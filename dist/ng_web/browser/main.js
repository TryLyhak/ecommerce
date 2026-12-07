import {
  StarRating
} from "./chunk-FCDFFHB7.js";
import {
  CatalogService
} from "./chunk-YVP4PYSM.js";
import {
  CartStore
} from "./chunk-WHYF4R2T.js";
import {
  AuthService
} from "./chunk-JHWMD45N.js";
import {
  ORDER_STATUS_LABELS,
  PAYMENT_METHOD_LABELS,
  PAYMENT_STATUS_LABELS
} from "./chunk-KOGZWMD5.js";
import {
  ActivatedRoute,
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterModule,
  RouterOutlet,
  bootstrapApplication,
  provideRouter
} from "./chunk-M3QW3S2N.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  MaxLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-PMFIJQHV.js";
import {
  require_sweetalert2_all,
  showToast
} from "./chunk-AGEWHL7N.js";
import {
  apiErrorMessage,
  apiErrorMessages
} from "./chunk-646IUZ62.js";
import {
  CurrencyPipe,
  DatePipe,
  Location
} from "./chunk-QLX642OA.js";
import {
  Component,
  DestroyRef,
  EMPTY,
  HostListener,
  HttpClient,
  HttpErrorResponse,
  HttpParams,
  Injectable,
  Observable,
  Pipe,
  RuntimeError,
  __commonJS,
  __objRest,
  __spreadProps,
  __spreadValues,
  __toESM,
  assertInInjectionContext,
  assertNotInReactiveContext,
  catchError,
  computed,
  effect,
  environment,
  exhaustMap,
  filter,
  finalize,
  forkJoin,
  inject,
  input,
  interval,
  map,
  provideHttpClient,
  setClassMetadata,
  signal,
  takeUntil,
  tap,
  throwError,
  untracked,
  withInterceptors,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefinePipe,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinterpolate1,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtrustConstantResourceUrl
} from "./chunk-VV3H4HI4.js";

// node_modules/qrcode/lib/can-promise.js
var require_can_promise = __commonJS({
  "node_modules/qrcode/lib/can-promise.js"(exports, module) {
    "use strict";
    module.exports = function() {
      return typeof Promise === "function" && Promise.prototype && Promise.prototype.then;
    };
  }
});

// node_modules/qrcode/lib/core/utils.js
var require_utils = __commonJS({
  "node_modules/qrcode/lib/core/utils.js"(exports) {
    "use strict";
    var toSJISFunction;
    var CODEWORDS_COUNT = [
      0,
      // Not used
      26,
      44,
      70,
      100,
      134,
      172,
      196,
      242,
      292,
      346,
      404,
      466,
      532,
      581,
      655,
      733,
      815,
      901,
      991,
      1085,
      1156,
      1258,
      1364,
      1474,
      1588,
      1706,
      1828,
      1921,
      2051,
      2185,
      2323,
      2465,
      2611,
      2761,
      2876,
      3034,
      3196,
      3362,
      3532,
      3706
    ];
    exports.getSymbolSize = function getSymbolSize(version) {
      if (!version) throw new Error('"version" cannot be null or undefined');
      if (version < 1 || version > 40) throw new Error('"version" should be in range from 1 to 40');
      return version * 4 + 17;
    };
    exports.getSymbolTotalCodewords = function getSymbolTotalCodewords(version) {
      return CODEWORDS_COUNT[version];
    };
    exports.getBCHDigit = function(data) {
      let digit = 0;
      while (data !== 0) {
        digit++;
        data >>>= 1;
      }
      return digit;
    };
    exports.setToSJISFunction = function setToSJISFunction(f) {
      if (typeof f !== "function") {
        throw new Error('"toSJISFunc" is not a valid function.');
      }
      toSJISFunction = f;
    };
    exports.isKanjiModeEnabled = function() {
      return typeof toSJISFunction !== "undefined";
    };
    exports.toSJIS = function toSJIS(kanji) {
      return toSJISFunction(kanji);
    };
  }
});

// node_modules/qrcode/lib/core/error-correction-level.js
var require_error_correction_level = __commonJS({
  "node_modules/qrcode/lib/core/error-correction-level.js"(exports) {
    "use strict";
    exports.L = { bit: 1 };
    exports.M = { bit: 0 };
    exports.Q = { bit: 3 };
    exports.H = { bit: 2 };
    function fromString(string) {
      if (typeof string !== "string") {
        throw new Error("Param is not a string");
      }
      const lcStr = string.toLowerCase();
      switch (lcStr) {
        case "l":
        case "low":
          return exports.L;
        case "m":
        case "medium":
          return exports.M;
        case "q":
        case "quartile":
          return exports.Q;
        case "h":
        case "high":
          return exports.H;
        default:
          throw new Error("Unknown EC Level: " + string);
      }
    }
    exports.isValid = function isValid(level) {
      return level && typeof level.bit !== "undefined" && level.bit >= 0 && level.bit < 4;
    };
    exports.from = function from(value, defaultValue) {
      if (exports.isValid(value)) {
        return value;
      }
      try {
        return fromString(value);
      } catch (e) {
        return defaultValue;
      }
    };
  }
});

// node_modules/qrcode/lib/core/bit-buffer.js
var require_bit_buffer = __commonJS({
  "node_modules/qrcode/lib/core/bit-buffer.js"(exports, module) {
    "use strict";
    function BitBuffer() {
      this.buffer = [];
      this.length = 0;
    }
    BitBuffer.prototype = {
      get: function(index) {
        const bufIndex = Math.floor(index / 8);
        return (this.buffer[bufIndex] >>> 7 - index % 8 & 1) === 1;
      },
      put: function(num, length) {
        for (let i = 0; i < length; i++) {
          this.putBit((num >>> length - i - 1 & 1) === 1);
        }
      },
      getLengthInBits: function() {
        return this.length;
      },
      putBit: function(bit) {
        const bufIndex = Math.floor(this.length / 8);
        if (this.buffer.length <= bufIndex) {
          this.buffer.push(0);
        }
        if (bit) {
          this.buffer[bufIndex] |= 128 >>> this.length % 8;
        }
        this.length++;
      }
    };
    module.exports = BitBuffer;
  }
});

// node_modules/qrcode/lib/core/bit-matrix.js
var require_bit_matrix = __commonJS({
  "node_modules/qrcode/lib/core/bit-matrix.js"(exports, module) {
    "use strict";
    function BitMatrix(size) {
      if (!size || size < 1) {
        throw new Error("BitMatrix size must be defined and greater than 0");
      }
      this.size = size;
      this.data = new Uint8Array(size * size);
      this.reservedBit = new Uint8Array(size * size);
    }
    BitMatrix.prototype.set = function(row, col, value, reserved) {
      const index = row * this.size + col;
      this.data[index] = value;
      if (reserved) this.reservedBit[index] = true;
    };
    BitMatrix.prototype.get = function(row, col) {
      return this.data[row * this.size + col];
    };
    BitMatrix.prototype.xor = function(row, col, value) {
      this.data[row * this.size + col] ^= value;
    };
    BitMatrix.prototype.isReserved = function(row, col) {
      return this.reservedBit[row * this.size + col];
    };
    module.exports = BitMatrix;
  }
});

// node_modules/qrcode/lib/core/alignment-pattern.js
var require_alignment_pattern = __commonJS({
  "node_modules/qrcode/lib/core/alignment-pattern.js"(exports) {
    "use strict";
    var getSymbolSize = require_utils().getSymbolSize;
    exports.getRowColCoords = function getRowColCoords(version) {
      if (version === 1) return [];
      const posCount = Math.floor(version / 7) + 2;
      const size = getSymbolSize(version);
      const intervals = size === 145 ? 26 : Math.ceil((size - 13) / (2 * posCount - 2)) * 2;
      const positions = [size - 7];
      for (let i = 1; i < posCount - 1; i++) {
        positions[i] = positions[i - 1] - intervals;
      }
      positions.push(6);
      return positions.reverse();
    };
    exports.getPositions = function getPositions(version) {
      const coords = [];
      const pos = exports.getRowColCoords(version);
      const posLength = pos.length;
      for (let i = 0; i < posLength; i++) {
        for (let j = 0; j < posLength; j++) {
          if (i === 0 && j === 0 || // top-left
          i === 0 && j === posLength - 1 || // bottom-left
          i === posLength - 1 && j === 0) {
            continue;
          }
          coords.push([pos[i], pos[j]]);
        }
      }
      return coords;
    };
  }
});

// node_modules/qrcode/lib/core/finder-pattern.js
var require_finder_pattern = __commonJS({
  "node_modules/qrcode/lib/core/finder-pattern.js"(exports) {
    "use strict";
    var getSymbolSize = require_utils().getSymbolSize;
    var FINDER_PATTERN_SIZE = 7;
    exports.getPositions = function getPositions(version) {
      const size = getSymbolSize(version);
      return [
        // top-left
        [0, 0],
        // top-right
        [size - FINDER_PATTERN_SIZE, 0],
        // bottom-left
        [0, size - FINDER_PATTERN_SIZE]
      ];
    };
  }
});

// node_modules/qrcode/lib/core/mask-pattern.js
var require_mask_pattern = __commonJS({
  "node_modules/qrcode/lib/core/mask-pattern.js"(exports) {
    "use strict";
    exports.Patterns = {
      PATTERN000: 0,
      PATTERN001: 1,
      PATTERN010: 2,
      PATTERN011: 3,
      PATTERN100: 4,
      PATTERN101: 5,
      PATTERN110: 6,
      PATTERN111: 7
    };
    var PenaltyScores = {
      N1: 3,
      N2: 3,
      N3: 40,
      N4: 10
    };
    exports.isValid = function isValid(mask) {
      return mask != null && mask !== "" && !isNaN(mask) && mask >= 0 && mask <= 7;
    };
    exports.from = function from(value) {
      return exports.isValid(value) ? parseInt(value, 10) : void 0;
    };
    exports.getPenaltyN1 = function getPenaltyN1(data) {
      const size = data.size;
      let points = 0;
      let sameCountCol = 0;
      let sameCountRow = 0;
      let lastCol = null;
      let lastRow = null;
      for (let row = 0; row < size; row++) {
        sameCountCol = sameCountRow = 0;
        lastCol = lastRow = null;
        for (let col = 0; col < size; col++) {
          let module2 = data.get(row, col);
          if (module2 === lastCol) {
            sameCountCol++;
          } else {
            if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
            lastCol = module2;
            sameCountCol = 1;
          }
          module2 = data.get(col, row);
          if (module2 === lastRow) {
            sameCountRow++;
          } else {
            if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
            lastRow = module2;
            sameCountRow = 1;
          }
        }
        if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
        if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
      }
      return points;
    };
    exports.getPenaltyN2 = function getPenaltyN2(data) {
      const size = data.size;
      let points = 0;
      for (let row = 0; row < size - 1; row++) {
        for (let col = 0; col < size - 1; col++) {
          const last = data.get(row, col) + data.get(row, col + 1) + data.get(row + 1, col) + data.get(row + 1, col + 1);
          if (last === 4 || last === 0) points++;
        }
      }
      return points * PenaltyScores.N2;
    };
    exports.getPenaltyN3 = function getPenaltyN3(data) {
      const size = data.size;
      let points = 0;
      let bitsCol = 0;
      let bitsRow = 0;
      for (let row = 0; row < size; row++) {
        bitsCol = bitsRow = 0;
        for (let col = 0; col < size; col++) {
          bitsCol = bitsCol << 1 & 2047 | data.get(row, col);
          if (col >= 10 && (bitsCol === 1488 || bitsCol === 93)) points++;
          bitsRow = bitsRow << 1 & 2047 | data.get(col, row);
          if (col >= 10 && (bitsRow === 1488 || bitsRow === 93)) points++;
        }
      }
      return points * PenaltyScores.N3;
    };
    exports.getPenaltyN4 = function getPenaltyN4(data) {
      let darkCount = 0;
      const modulesCount = data.data.length;
      for (let i = 0; i < modulesCount; i++) darkCount += data.data[i];
      const k = Math.abs(Math.ceil(darkCount * 100 / modulesCount / 5) - 10);
      return k * PenaltyScores.N4;
    };
    function getMaskAt(maskPattern, i, j) {
      switch (maskPattern) {
        case exports.Patterns.PATTERN000:
          return (i + j) % 2 === 0;
        case exports.Patterns.PATTERN001:
          return i % 2 === 0;
        case exports.Patterns.PATTERN010:
          return j % 3 === 0;
        case exports.Patterns.PATTERN011:
          return (i + j) % 3 === 0;
        case exports.Patterns.PATTERN100:
          return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0;
        case exports.Patterns.PATTERN101:
          return i * j % 2 + i * j % 3 === 0;
        case exports.Patterns.PATTERN110:
          return (i * j % 2 + i * j % 3) % 2 === 0;
        case exports.Patterns.PATTERN111:
          return (i * j % 3 + (i + j) % 2) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + maskPattern);
      }
    }
    exports.applyMask = function applyMask(pattern, data) {
      const size = data.size;
      for (let col = 0; col < size; col++) {
        for (let row = 0; row < size; row++) {
          if (data.isReserved(row, col)) continue;
          data.xor(row, col, getMaskAt(pattern, row, col));
        }
      }
    };
    exports.getBestMask = function getBestMask(data, setupFormatFunc) {
      const numPatterns = Object.keys(exports.Patterns).length;
      let bestPattern = 0;
      let lowerPenalty = Infinity;
      for (let p = 0; p < numPatterns; p++) {
        setupFormatFunc(p);
        exports.applyMask(p, data);
        const penalty = exports.getPenaltyN1(data) + exports.getPenaltyN2(data) + exports.getPenaltyN3(data) + exports.getPenaltyN4(data);
        exports.applyMask(p, data);
        if (penalty < lowerPenalty) {
          lowerPenalty = penalty;
          bestPattern = p;
        }
      }
      return bestPattern;
    };
  }
});

// node_modules/qrcode/lib/core/error-correction-code.js
var require_error_correction_code = __commonJS({
  "node_modules/qrcode/lib/core/error-correction-code.js"(exports) {
    "use strict";
    var ECLevel = require_error_correction_level();
    var EC_BLOCKS_TABLE = [
      // L  M  Q  H
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      2,
      2,
      1,
      2,
      2,
      4,
      1,
      2,
      4,
      4,
      2,
      4,
      4,
      4,
      2,
      4,
      6,
      5,
      2,
      4,
      6,
      6,
      2,
      5,
      8,
      8,
      4,
      5,
      8,
      8,
      4,
      5,
      8,
      11,
      4,
      8,
      10,
      11,
      4,
      9,
      12,
      16,
      4,
      9,
      16,
      16,
      6,
      10,
      12,
      18,
      6,
      10,
      17,
      16,
      6,
      11,
      16,
      19,
      6,
      13,
      18,
      21,
      7,
      14,
      21,
      25,
      8,
      16,
      20,
      25,
      8,
      17,
      23,
      25,
      9,
      17,
      23,
      34,
      9,
      18,
      25,
      30,
      10,
      20,
      27,
      32,
      12,
      21,
      29,
      35,
      12,
      23,
      34,
      37,
      12,
      25,
      34,
      40,
      13,
      26,
      35,
      42,
      14,
      28,
      38,
      45,
      15,
      29,
      40,
      48,
      16,
      31,
      43,
      51,
      17,
      33,
      45,
      54,
      18,
      35,
      48,
      57,
      19,
      37,
      51,
      60,
      19,
      38,
      53,
      63,
      20,
      40,
      56,
      66,
      21,
      43,
      59,
      70,
      22,
      45,
      62,
      74,
      24,
      47,
      65,
      77,
      25,
      49,
      68,
      81
    ];
    var EC_CODEWORDS_TABLE = [
      // L  M  Q  H
      7,
      10,
      13,
      17,
      10,
      16,
      22,
      28,
      15,
      26,
      36,
      44,
      20,
      36,
      52,
      64,
      26,
      48,
      72,
      88,
      36,
      64,
      96,
      112,
      40,
      72,
      108,
      130,
      48,
      88,
      132,
      156,
      60,
      110,
      160,
      192,
      72,
      130,
      192,
      224,
      80,
      150,
      224,
      264,
      96,
      176,
      260,
      308,
      104,
      198,
      288,
      352,
      120,
      216,
      320,
      384,
      132,
      240,
      360,
      432,
      144,
      280,
      408,
      480,
      168,
      308,
      448,
      532,
      180,
      338,
      504,
      588,
      196,
      364,
      546,
      650,
      224,
      416,
      600,
      700,
      224,
      442,
      644,
      750,
      252,
      476,
      690,
      816,
      270,
      504,
      750,
      900,
      300,
      560,
      810,
      960,
      312,
      588,
      870,
      1050,
      336,
      644,
      952,
      1110,
      360,
      700,
      1020,
      1200,
      390,
      728,
      1050,
      1260,
      420,
      784,
      1140,
      1350,
      450,
      812,
      1200,
      1440,
      480,
      868,
      1290,
      1530,
      510,
      924,
      1350,
      1620,
      540,
      980,
      1440,
      1710,
      570,
      1036,
      1530,
      1800,
      570,
      1064,
      1590,
      1890,
      600,
      1120,
      1680,
      1980,
      630,
      1204,
      1770,
      2100,
      660,
      1260,
      1860,
      2220,
      720,
      1316,
      1950,
      2310,
      750,
      1372,
      2040,
      2430
    ];
    exports.getBlocksCount = function getBlocksCount(version, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case ECLevel.L:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 0];
        case ECLevel.M:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 1];
        case ECLevel.Q:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 2];
        case ECLevel.H:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
    exports.getTotalCodewordsCount = function getTotalCodewordsCount(version, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case ECLevel.L:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 0];
        case ECLevel.M:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 1];
        case ECLevel.Q:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 2];
        case ECLevel.H:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
  }
});

// node_modules/qrcode/lib/core/galois-field.js
var require_galois_field = __commonJS({
  "node_modules/qrcode/lib/core/galois-field.js"(exports) {
    "use strict";
    var EXP_TABLE = new Uint8Array(512);
    var LOG_TABLE = new Uint8Array(256);
    (function initTables() {
      let x = 1;
      for (let i = 0; i < 255; i++) {
        EXP_TABLE[i] = x;
        LOG_TABLE[x] = i;
        x <<= 1;
        if (x & 256) {
          x ^= 285;
        }
      }
      for (let i = 255; i < 512; i++) {
        EXP_TABLE[i] = EXP_TABLE[i - 255];
      }
    })();
    exports.log = function log(n) {
      if (n < 1) throw new Error("log(" + n + ")");
      return LOG_TABLE[n];
    };
    exports.exp = function exp(n) {
      return EXP_TABLE[n];
    };
    exports.mul = function mul(x, y) {
      if (x === 0 || y === 0) return 0;
      return EXP_TABLE[LOG_TABLE[x] + LOG_TABLE[y]];
    };
  }
});

// node_modules/qrcode/lib/core/polynomial.js
var require_polynomial = __commonJS({
  "node_modules/qrcode/lib/core/polynomial.js"(exports) {
    "use strict";
    var GF = require_galois_field();
    exports.mul = function mul(p1, p2) {
      const coeff = new Uint8Array(p1.length + p2.length - 1);
      for (let i = 0; i < p1.length; i++) {
        for (let j = 0; j < p2.length; j++) {
          coeff[i + j] ^= GF.mul(p1[i], p2[j]);
        }
      }
      return coeff;
    };
    exports.mod = function mod(divident, divisor) {
      let result = new Uint8Array(divident);
      while (result.length - divisor.length >= 0) {
        const coeff = result[0];
        for (let i = 0; i < divisor.length; i++) {
          result[i] ^= GF.mul(divisor[i], coeff);
        }
        let offset = 0;
        while (offset < result.length && result[offset] === 0) offset++;
        result = result.slice(offset);
      }
      return result;
    };
    exports.generateECPolynomial = function generateECPolynomial(degree) {
      let poly = new Uint8Array([1]);
      for (let i = 0; i < degree; i++) {
        poly = exports.mul(poly, new Uint8Array([1, GF.exp(i)]));
      }
      return poly;
    };
  }
});

// node_modules/qrcode/lib/core/reed-solomon-encoder.js
var require_reed_solomon_encoder = __commonJS({
  "node_modules/qrcode/lib/core/reed-solomon-encoder.js"(exports, module) {
    "use strict";
    var Polynomial = require_polynomial();
    function ReedSolomonEncoder(degree) {
      this.genPoly = void 0;
      this.degree = degree;
      if (this.degree) this.initialize(this.degree);
    }
    ReedSolomonEncoder.prototype.initialize = function initialize(degree) {
      this.degree = degree;
      this.genPoly = Polynomial.generateECPolynomial(this.degree);
    };
    ReedSolomonEncoder.prototype.encode = function encode(data) {
      if (!this.genPoly) {
        throw new Error("Encoder not initialized");
      }
      const paddedData = new Uint8Array(data.length + this.degree);
      paddedData.set(data);
      const remainder = Polynomial.mod(paddedData, this.genPoly);
      const start = this.degree - remainder.length;
      if (start > 0) {
        const buff = new Uint8Array(this.degree);
        buff.set(remainder, start);
        return buff;
      }
      return remainder;
    };
    module.exports = ReedSolomonEncoder;
  }
});

// node_modules/qrcode/lib/core/version-check.js
var require_version_check = __commonJS({
  "node_modules/qrcode/lib/core/version-check.js"(exports) {
    "use strict";
    exports.isValid = function isValid(version) {
      return !isNaN(version) && version >= 1 && version <= 40;
    };
  }
});

// node_modules/qrcode/lib/core/regex.js
var require_regex = __commonJS({
  "node_modules/qrcode/lib/core/regex.js"(exports) {
    "use strict";
    var numeric = "[0-9]+";
    var alphanumeric = "[A-Z $%*+\\-./:]+";
    var kanji = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
    kanji = kanji.replace(/u/g, "\\u");
    var byte = "(?:(?![A-Z0-9 $%*+\\-./:]|" + kanji + ")(?:.|[\r\n]))+";
    exports.KANJI = new RegExp(kanji, "g");
    exports.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
    exports.BYTE = new RegExp(byte, "g");
    exports.NUMERIC = new RegExp(numeric, "g");
    exports.ALPHANUMERIC = new RegExp(alphanumeric, "g");
    var TEST_KANJI = new RegExp("^" + kanji + "$");
    var TEST_NUMERIC = new RegExp("^" + numeric + "$");
    var TEST_ALPHANUMERIC = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
    exports.testKanji = function testKanji(str) {
      return TEST_KANJI.test(str);
    };
    exports.testNumeric = function testNumeric(str) {
      return TEST_NUMERIC.test(str);
    };
    exports.testAlphanumeric = function testAlphanumeric(str) {
      return TEST_ALPHANUMERIC.test(str);
    };
  }
});

// node_modules/qrcode/lib/core/mode.js
var require_mode = __commonJS({
  "node_modules/qrcode/lib/core/mode.js"(exports) {
    "use strict";
    var VersionCheck = require_version_check();
    var Regex = require_regex();
    exports.NUMERIC = {
      id: "Numeric",
      bit: 1 << 0,
      ccBits: [10, 12, 14]
    };
    exports.ALPHANUMERIC = {
      id: "Alphanumeric",
      bit: 1 << 1,
      ccBits: [9, 11, 13]
    };
    exports.BYTE = {
      id: "Byte",
      bit: 1 << 2,
      ccBits: [8, 16, 16]
    };
    exports.KANJI = {
      id: "Kanji",
      bit: 1 << 3,
      ccBits: [8, 10, 12]
    };
    exports.MIXED = {
      bit: -1
    };
    exports.getCharCountIndicator = function getCharCountIndicator(mode, version) {
      if (!mode.ccBits) throw new Error("Invalid mode: " + mode);
      if (!VersionCheck.isValid(version)) {
        throw new Error("Invalid version: " + version);
      }
      if (version >= 1 && version < 10) return mode.ccBits[0];
      else if (version < 27) return mode.ccBits[1];
      return mode.ccBits[2];
    };
    exports.getBestModeForData = function getBestModeForData(dataStr) {
      if (Regex.testNumeric(dataStr)) return exports.NUMERIC;
      else if (Regex.testAlphanumeric(dataStr)) return exports.ALPHANUMERIC;
      else if (Regex.testKanji(dataStr)) return exports.KANJI;
      else return exports.BYTE;
    };
    exports.toString = function toString(mode) {
      if (mode && mode.id) return mode.id;
      throw new Error("Invalid mode");
    };
    exports.isValid = function isValid(mode) {
      return mode && mode.bit && mode.ccBits;
    };
    function fromString(string) {
      if (typeof string !== "string") {
        throw new Error("Param is not a string");
      }
      const lcStr = string.toLowerCase();
      switch (lcStr) {
        case "numeric":
          return exports.NUMERIC;
        case "alphanumeric":
          return exports.ALPHANUMERIC;
        case "kanji":
          return exports.KANJI;
        case "byte":
          return exports.BYTE;
        default:
          throw new Error("Unknown mode: " + string);
      }
    }
    exports.from = function from(value, defaultValue) {
      if (exports.isValid(value)) {
        return value;
      }
      try {
        return fromString(value);
      } catch (e) {
        return defaultValue;
      }
    };
  }
});

// node_modules/qrcode/lib/core/version.js
var require_version = __commonJS({
  "node_modules/qrcode/lib/core/version.js"(exports) {
    "use strict";
    var Utils = require_utils();
    var ECCode = require_error_correction_code();
    var ECLevel = require_error_correction_level();
    var Mode = require_mode();
    var VersionCheck = require_version_check();
    var G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
    var G18_BCH = Utils.getBCHDigit(G18);
    function getBestVersionForDataLength(mode, length, errorCorrectionLevel) {
      for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
        if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, mode)) {
          return currentVersion;
        }
      }
      return void 0;
    }
    function getReservedBitsCount(mode, version) {
      return Mode.getCharCountIndicator(mode, version) + 4;
    }
    function getTotalBitsFromDataArray(segments, version) {
      let totalBits = 0;
      segments.forEach(function(data) {
        const reservedBits = getReservedBitsCount(data.mode, version);
        totalBits += reservedBits + data.getBitsLength();
      });
      return totalBits;
    }
    function getBestVersionForMixedData(segments, errorCorrectionLevel) {
      for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
        const length = getTotalBitsFromDataArray(segments, currentVersion);
        if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, Mode.MIXED)) {
          return currentVersion;
        }
      }
      return void 0;
    }
    exports.from = function from(value, defaultValue) {
      if (VersionCheck.isValid(value)) {
        return parseInt(value, 10);
      }
      return defaultValue;
    };
    exports.getCapacity = function getCapacity(version, errorCorrectionLevel, mode) {
      if (!VersionCheck.isValid(version)) {
        throw new Error("Invalid QR Code version");
      }
      if (typeof mode === "undefined") mode = Mode.BYTE;
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
      if (mode === Mode.MIXED) return dataTotalCodewordsBits;
      const usableBits = dataTotalCodewordsBits - getReservedBitsCount(mode, version);
      switch (mode) {
        case Mode.NUMERIC:
          return Math.floor(usableBits / 10 * 3);
        case Mode.ALPHANUMERIC:
          return Math.floor(usableBits / 11 * 2);
        case Mode.KANJI:
          return Math.floor(usableBits / 13);
        case Mode.BYTE:
        default:
          return Math.floor(usableBits / 8);
      }
    };
    exports.getBestVersionForData = function getBestVersionForData(data, errorCorrectionLevel) {
      let seg;
      const ecl = ECLevel.from(errorCorrectionLevel, ECLevel.M);
      if (Array.isArray(data)) {
        if (data.length > 1) {
          return getBestVersionForMixedData(data, ecl);
        }
        if (data.length === 0) {
          return 1;
        }
        seg = data[0];
      } else {
        seg = data;
      }
      return getBestVersionForDataLength(seg.mode, seg.getLength(), ecl);
    };
    exports.getEncodedBits = function getEncodedBits(version) {
      if (!VersionCheck.isValid(version) || version < 7) {
        throw new Error("Invalid QR Code version");
      }
      let d = version << 12;
      while (Utils.getBCHDigit(d) - G18_BCH >= 0) {
        d ^= G18 << Utils.getBCHDigit(d) - G18_BCH;
      }
      return version << 12 | d;
    };
  }
});

// node_modules/qrcode/lib/core/format-info.js
var require_format_info = __commonJS({
  "node_modules/qrcode/lib/core/format-info.js"(exports) {
    "use strict";
    var Utils = require_utils();
    var G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
    var G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
    var G15_BCH = Utils.getBCHDigit(G15);
    exports.getEncodedBits = function getEncodedBits(errorCorrectionLevel, mask) {
      const data = errorCorrectionLevel.bit << 3 | mask;
      let d = data << 10;
      while (Utils.getBCHDigit(d) - G15_BCH >= 0) {
        d ^= G15 << Utils.getBCHDigit(d) - G15_BCH;
      }
      return (data << 10 | d) ^ G15_MASK;
    };
  }
});

// node_modules/qrcode/lib/core/numeric-data.js
var require_numeric_data = __commonJS({
  "node_modules/qrcode/lib/core/numeric-data.js"(exports, module) {
    "use strict";
    var Mode = require_mode();
    function NumericData(data) {
      this.mode = Mode.NUMERIC;
      this.data = data.toString();
    }
    NumericData.getBitsLength = function getBitsLength(length) {
      return 10 * Math.floor(length / 3) + (length % 3 ? length % 3 * 3 + 1 : 0);
    };
    NumericData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    NumericData.prototype.getBitsLength = function getBitsLength() {
      return NumericData.getBitsLength(this.data.length);
    };
    NumericData.prototype.write = function write(bitBuffer) {
      let i, group, value;
      for (i = 0; i + 3 <= this.data.length; i += 3) {
        group = this.data.substr(i, 3);
        value = parseInt(group, 10);
        bitBuffer.put(value, 10);
      }
      const remainingNum = this.data.length - i;
      if (remainingNum > 0) {
        group = this.data.substr(i);
        value = parseInt(group, 10);
        bitBuffer.put(value, remainingNum * 3 + 1);
      }
    };
    module.exports = NumericData;
  }
});

// node_modules/qrcode/lib/core/alphanumeric-data.js
var require_alphanumeric_data = __commonJS({
  "node_modules/qrcode/lib/core/alphanumeric-data.js"(exports, module) {
    "use strict";
    var Mode = require_mode();
    var ALPHA_NUM_CHARS = [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
      "H",
      "I",
      "J",
      "K",
      "L",
      "M",
      "N",
      "O",
      "P",
      "Q",
      "R",
      "S",
      "T",
      "U",
      "V",
      "W",
      "X",
      "Y",
      "Z",
      " ",
      "$",
      "%",
      "*",
      "+",
      "-",
      ".",
      "/",
      ":"
    ];
    function AlphanumericData(data) {
      this.mode = Mode.ALPHANUMERIC;
      this.data = data;
    }
    AlphanumericData.getBitsLength = function getBitsLength(length) {
      return 11 * Math.floor(length / 2) + 6 * (length % 2);
    };
    AlphanumericData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    AlphanumericData.prototype.getBitsLength = function getBitsLength() {
      return AlphanumericData.getBitsLength(this.data.length);
    };
    AlphanumericData.prototype.write = function write(bitBuffer) {
      let i;
      for (i = 0; i + 2 <= this.data.length; i += 2) {
        let value = ALPHA_NUM_CHARS.indexOf(this.data[i]) * 45;
        value += ALPHA_NUM_CHARS.indexOf(this.data[i + 1]);
        bitBuffer.put(value, 11);
      }
      if (this.data.length % 2) {
        bitBuffer.put(ALPHA_NUM_CHARS.indexOf(this.data[i]), 6);
      }
    };
    module.exports = AlphanumericData;
  }
});

// node_modules/qrcode/lib/core/byte-data.js
var require_byte_data = __commonJS({
  "node_modules/qrcode/lib/core/byte-data.js"(exports, module) {
    "use strict";
    var Mode = require_mode();
    function ByteData(data) {
      this.mode = Mode.BYTE;
      if (typeof data === "string") {
        this.data = new TextEncoder().encode(data);
      } else {
        this.data = new Uint8Array(data);
      }
    }
    ByteData.getBitsLength = function getBitsLength(length) {
      return length * 8;
    };
    ByteData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    ByteData.prototype.getBitsLength = function getBitsLength() {
      return ByteData.getBitsLength(this.data.length);
    };
    ByteData.prototype.write = function(bitBuffer) {
      for (let i = 0, l = this.data.length; i < l; i++) {
        bitBuffer.put(this.data[i], 8);
      }
    };
    module.exports = ByteData;
  }
});

// node_modules/qrcode/lib/core/kanji-data.js
var require_kanji_data = __commonJS({
  "node_modules/qrcode/lib/core/kanji-data.js"(exports, module) {
    "use strict";
    var Mode = require_mode();
    var Utils = require_utils();
    function KanjiData(data) {
      this.mode = Mode.KANJI;
      this.data = data;
    }
    KanjiData.getBitsLength = function getBitsLength(length) {
      return length * 13;
    };
    KanjiData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    KanjiData.prototype.getBitsLength = function getBitsLength() {
      return KanjiData.getBitsLength(this.data.length);
    };
    KanjiData.prototype.write = function(bitBuffer) {
      let i;
      for (i = 0; i < this.data.length; i++) {
        let value = Utils.toSJIS(this.data[i]);
        if (value >= 33088 && value <= 40956) {
          value -= 33088;
        } else if (value >= 57408 && value <= 60351) {
          value -= 49472;
        } else {
          throw new Error(
            "Invalid SJIS character: " + this.data[i] + "\nMake sure your charset is UTF-8"
          );
        }
        value = (value >>> 8 & 255) * 192 + (value & 255);
        bitBuffer.put(value, 13);
      }
    };
    module.exports = KanjiData;
  }
});

// node_modules/dijkstrajs/dijkstra.js
var require_dijkstra = __commonJS({
  "node_modules/dijkstrajs/dijkstra.js"(exports, module) {
    "use strict";
    var dijkstra = {
      single_source_shortest_paths: function(graph, s, d) {
        var predecessors = {};
        var costs = {};
        costs[s] = 0;
        var open = dijkstra.PriorityQueue.make();
        open.push(s, 0);
        var closest, u, v, cost_of_s_to_u, adjacent_nodes, cost_of_e, cost_of_s_to_u_plus_cost_of_e, cost_of_s_to_v, first_visit;
        while (!open.empty()) {
          closest = open.pop();
          u = closest.value;
          cost_of_s_to_u = closest.cost;
          adjacent_nodes = graph[u] || {};
          for (v in adjacent_nodes) {
            if (adjacent_nodes.hasOwnProperty(v)) {
              cost_of_e = adjacent_nodes[v];
              cost_of_s_to_u_plus_cost_of_e = cost_of_s_to_u + cost_of_e;
              cost_of_s_to_v = costs[v];
              first_visit = typeof costs[v] === "undefined";
              if (first_visit || cost_of_s_to_v > cost_of_s_to_u_plus_cost_of_e) {
                costs[v] = cost_of_s_to_u_plus_cost_of_e;
                open.push(v, cost_of_s_to_u_plus_cost_of_e);
                predecessors[v] = u;
              }
            }
          }
        }
        if (typeof d !== "undefined" && typeof costs[d] === "undefined") {
          var msg = ["Could not find a path from ", s, " to ", d, "."].join("");
          throw new Error(msg);
        }
        return predecessors;
      },
      extract_shortest_path_from_predecessor_list: function(predecessors, d) {
        var nodes = [];
        var u = d;
        var predecessor;
        while (u) {
          nodes.push(u);
          predecessor = predecessors[u];
          u = predecessors[u];
        }
        nodes.reverse();
        return nodes;
      },
      find_path: function(graph, s, d) {
        var predecessors = dijkstra.single_source_shortest_paths(graph, s, d);
        return dijkstra.extract_shortest_path_from_predecessor_list(
          predecessors,
          d
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(opts) {
          var T = dijkstra.PriorityQueue, t = {}, key;
          opts = opts || {};
          for (key in T) {
            if (T.hasOwnProperty(key)) {
              t[key] = T[key];
            }
          }
          t.queue = [];
          t.sorter = opts.sorter || T.default_sorter;
          return t;
        },
        default_sorter: function(a, b) {
          return a.cost - b.cost;
        },
        /**
         * Add a new item to the queue and ensure the highest priority element
         * is at the front of the queue.
         */
        push: function(value, cost) {
          var item = { value, cost };
          this.queue.push(item);
          this.queue.sort(this.sorter);
        },
        /**
         * Return the highest priority element in the queue.
         */
        pop: function() {
          return this.queue.shift();
        },
        empty: function() {
          return this.queue.length === 0;
        }
      }
    };
    if (typeof module !== "undefined") {
      module.exports = dijkstra;
    }
  }
});

// node_modules/qrcode/lib/core/segments.js
var require_segments = __commonJS({
  "node_modules/qrcode/lib/core/segments.js"(exports) {
    "use strict";
    var Mode = require_mode();
    var NumericData = require_numeric_data();
    var AlphanumericData = require_alphanumeric_data();
    var ByteData = require_byte_data();
    var KanjiData = require_kanji_data();
    var Regex = require_regex();
    var Utils = require_utils();
    var dijkstra = require_dijkstra();
    function getStringByteLength(str) {
      return unescape(encodeURIComponent(str)).length;
    }
    function getSegments(regex, mode, str) {
      const segments = [];
      let result;
      while ((result = regex.exec(str)) !== null) {
        segments.push({
          data: result[0],
          index: result.index,
          mode,
          length: result[0].length
        });
      }
      return segments;
    }
    function getSegmentsFromString(dataStr) {
      const numSegs = getSegments(Regex.NUMERIC, Mode.NUMERIC, dataStr);
      const alphaNumSegs = getSegments(Regex.ALPHANUMERIC, Mode.ALPHANUMERIC, dataStr);
      let byteSegs;
      let kanjiSegs;
      if (Utils.isKanjiModeEnabled()) {
        byteSegs = getSegments(Regex.BYTE, Mode.BYTE, dataStr);
        kanjiSegs = getSegments(Regex.KANJI, Mode.KANJI, dataStr);
      } else {
        byteSegs = getSegments(Regex.BYTE_KANJI, Mode.BYTE, dataStr);
        kanjiSegs = [];
      }
      const segs = numSegs.concat(alphaNumSegs, byteSegs, kanjiSegs);
      return segs.sort(function(s1, s2) {
        return s1.index - s2.index;
      }).map(function(obj) {
        return {
          data: obj.data,
          mode: obj.mode,
          length: obj.length
        };
      });
    }
    function getSegmentBitsLength(length, mode) {
      switch (mode) {
        case Mode.NUMERIC:
          return NumericData.getBitsLength(length);
        case Mode.ALPHANUMERIC:
          return AlphanumericData.getBitsLength(length);
        case Mode.KANJI:
          return KanjiData.getBitsLength(length);
        case Mode.BYTE:
          return ByteData.getBitsLength(length);
      }
    }
    function mergeSegments(segs) {
      return segs.reduce(function(acc, curr) {
        const prevSeg = acc.length - 1 >= 0 ? acc[acc.length - 1] : null;
        if (prevSeg && prevSeg.mode === curr.mode) {
          acc[acc.length - 1].data += curr.data;
          return acc;
        }
        acc.push(curr);
        return acc;
      }, []);
    }
    function buildNodes(segs) {
      const nodes = [];
      for (let i = 0; i < segs.length; i++) {
        const seg = segs[i];
        switch (seg.mode) {
          case Mode.NUMERIC:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.ALPHANUMERIC, length: seg.length },
              { data: seg.data, mode: Mode.BYTE, length: seg.length }
            ]);
            break;
          case Mode.ALPHANUMERIC:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.BYTE, length: seg.length }
            ]);
            break;
          case Mode.KANJI:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
            ]);
            break;
          case Mode.BYTE:
            nodes.push([
              { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
            ]);
        }
      }
      return nodes;
    }
    function buildGraph(nodes, version) {
      const table = {};
      const graph = { start: {} };
      let prevNodeIds = ["start"];
      for (let i = 0; i < nodes.length; i++) {
        const nodeGroup = nodes[i];
        const currentNodeIds = [];
        for (let j = 0; j < nodeGroup.length; j++) {
          const node = nodeGroup[j];
          const key = "" + i + j;
          currentNodeIds.push(key);
          table[key] = { node, lastCount: 0 };
          graph[key] = {};
          for (let n = 0; n < prevNodeIds.length; n++) {
            const prevNodeId = prevNodeIds[n];
            if (table[prevNodeId] && table[prevNodeId].node.mode === node.mode) {
              graph[prevNodeId][key] = getSegmentBitsLength(table[prevNodeId].lastCount + node.length, node.mode) - getSegmentBitsLength(table[prevNodeId].lastCount, node.mode);
              table[prevNodeId].lastCount += node.length;
            } else {
              if (table[prevNodeId]) table[prevNodeId].lastCount = node.length;
              graph[prevNodeId][key] = getSegmentBitsLength(node.length, node.mode) + 4 + Mode.getCharCountIndicator(node.mode, version);
            }
          }
        }
        prevNodeIds = currentNodeIds;
      }
      for (let n = 0; n < prevNodeIds.length; n++) {
        graph[prevNodeIds[n]].end = 0;
      }
      return { map: graph, table };
    }
    function buildSingleSegment(data, modesHint) {
      let mode;
      const bestMode = Mode.getBestModeForData(data);
      mode = Mode.from(modesHint, bestMode);
      if (mode !== Mode.BYTE && mode.bit < bestMode.bit) {
        throw new Error('"' + data + '" cannot be encoded with mode ' + Mode.toString(mode) + ".\n Suggested mode is: " + Mode.toString(bestMode));
      }
      if (mode === Mode.KANJI && !Utils.isKanjiModeEnabled()) {
        mode = Mode.BYTE;
      }
      switch (mode) {
        case Mode.NUMERIC:
          return new NumericData(data);
        case Mode.ALPHANUMERIC:
          return new AlphanumericData(data);
        case Mode.KANJI:
          return new KanjiData(data);
        case Mode.BYTE:
          return new ByteData(data);
      }
    }
    exports.fromArray = function fromArray(array) {
      return array.reduce(function(acc, seg) {
        if (typeof seg === "string") {
          acc.push(buildSingleSegment(seg, null));
        } else if (seg.data) {
          acc.push(buildSingleSegment(seg.data, seg.mode));
        }
        return acc;
      }, []);
    };
    exports.fromString = function fromString(data, version) {
      const segs = getSegmentsFromString(data, Utils.isKanjiModeEnabled());
      const nodes = buildNodes(segs);
      const graph = buildGraph(nodes, version);
      const path = dijkstra.find_path(graph.map, "start", "end");
      const optimizedSegs = [];
      for (let i = 1; i < path.length - 1; i++) {
        optimizedSegs.push(graph.table[path[i]].node);
      }
      return exports.fromArray(mergeSegments(optimizedSegs));
    };
    exports.rawSplit = function rawSplit(data) {
      return exports.fromArray(
        getSegmentsFromString(data, Utils.isKanjiModeEnabled())
      );
    };
  }
});

// node_modules/qrcode/lib/core/qrcode.js
var require_qrcode = __commonJS({
  "node_modules/qrcode/lib/core/qrcode.js"(exports) {
    "use strict";
    var Utils = require_utils();
    var ECLevel = require_error_correction_level();
    var BitBuffer = require_bit_buffer();
    var BitMatrix = require_bit_matrix();
    var AlignmentPattern = require_alignment_pattern();
    var FinderPattern = require_finder_pattern();
    var MaskPattern = require_mask_pattern();
    var ECCode = require_error_correction_code();
    var ReedSolomonEncoder = require_reed_solomon_encoder();
    var Version = require_version();
    var FormatInfo = require_format_info();
    var Mode = require_mode();
    var Segments = require_segments();
    function setupFinderPattern(matrix, version) {
      const size = matrix.size;
      const pos = FinderPattern.getPositions(version);
      for (let i = 0; i < pos.length; i++) {
        const row = pos[i][0];
        const col = pos[i][1];
        for (let r = -1; r <= 7; r++) {
          if (row + r <= -1 || size <= row + r) continue;
          for (let c = -1; c <= 7; c++) {
            if (col + c <= -1 || size <= col + c) continue;
            if (r >= 0 && r <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (r === 0 || r === 6) || r >= 2 && r <= 4 && c >= 2 && c <= 4) {
              matrix.set(row + r, col + c, true, true);
            } else {
              matrix.set(row + r, col + c, false, true);
            }
          }
        }
      }
    }
    function setupTimingPattern(matrix) {
      const size = matrix.size;
      for (let r = 8; r < size - 8; r++) {
        const value = r % 2 === 0;
        matrix.set(r, 6, value, true);
        matrix.set(6, r, value, true);
      }
    }
    function setupAlignmentPattern(matrix, version) {
      const pos = AlignmentPattern.getPositions(version);
      for (let i = 0; i < pos.length; i++) {
        const row = pos[i][0];
        const col = pos[i][1];
        for (let r = -2; r <= 2; r++) {
          for (let c = -2; c <= 2; c++) {
            if (r === -2 || r === 2 || c === -2 || c === 2 || r === 0 && c === 0) {
              matrix.set(row + r, col + c, true, true);
            } else {
              matrix.set(row + r, col + c, false, true);
            }
          }
        }
      }
    }
    function setupVersionInfo(matrix, version) {
      const size = matrix.size;
      const bits = Version.getEncodedBits(version);
      let row, col, mod;
      for (let i = 0; i < 18; i++) {
        row = Math.floor(i / 3);
        col = i % 3 + size - 8 - 3;
        mod = (bits >> i & 1) === 1;
        matrix.set(row, col, mod, true);
        matrix.set(col, row, mod, true);
      }
    }
    function setupFormatInfo(matrix, errorCorrectionLevel, maskPattern) {
      const size = matrix.size;
      const bits = FormatInfo.getEncodedBits(errorCorrectionLevel, maskPattern);
      let i, mod;
      for (i = 0; i < 15; i++) {
        mod = (bits >> i & 1) === 1;
        if (i < 6) {
          matrix.set(i, 8, mod, true);
        } else if (i < 8) {
          matrix.set(i + 1, 8, mod, true);
        } else {
          matrix.set(size - 15 + i, 8, mod, true);
        }
        if (i < 8) {
          matrix.set(8, size - i - 1, mod, true);
        } else if (i < 9) {
          matrix.set(8, 15 - i - 1 + 1, mod, true);
        } else {
          matrix.set(8, 15 - i - 1, mod, true);
        }
      }
      matrix.set(size - 8, 8, 1, true);
    }
    function setupData(matrix, data) {
      const size = matrix.size;
      let inc = -1;
      let row = size - 1;
      let bitIndex = 7;
      let byteIndex = 0;
      for (let col = size - 1; col > 0; col -= 2) {
        if (col === 6) col--;
        while (true) {
          for (let c = 0; c < 2; c++) {
            if (!matrix.isReserved(row, col - c)) {
              let dark = false;
              if (byteIndex < data.length) {
                dark = (data[byteIndex] >>> bitIndex & 1) === 1;
              }
              matrix.set(row, col - c, dark);
              bitIndex--;
              if (bitIndex === -1) {
                byteIndex++;
                bitIndex = 7;
              }
            }
          }
          row += inc;
          if (row < 0 || size <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    }
    function createData(version, errorCorrectionLevel, segments) {
      const buffer = new BitBuffer();
      segments.forEach(function(data) {
        buffer.put(data.mode.bit, 4);
        buffer.put(data.getLength(), Mode.getCharCountIndicator(data.mode, version));
        data.write(buffer);
      });
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
      if (buffer.getLengthInBits() + 4 <= dataTotalCodewordsBits) {
        buffer.put(0, 4);
      }
      while (buffer.getLengthInBits() % 8 !== 0) {
        buffer.putBit(0);
      }
      const remainingByte = (dataTotalCodewordsBits - buffer.getLengthInBits()) / 8;
      for (let i = 0; i < remainingByte; i++) {
        buffer.put(i % 2 ? 17 : 236, 8);
      }
      return createCodewords(buffer, version, errorCorrectionLevel);
    }
    function createCodewords(bitBuffer, version, errorCorrectionLevel) {
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewords = totalCodewords - ecTotalCodewords;
      const ecTotalBlocks = ECCode.getBlocksCount(version, errorCorrectionLevel);
      const blocksInGroup2 = totalCodewords % ecTotalBlocks;
      const blocksInGroup1 = ecTotalBlocks - blocksInGroup2;
      const totalCodewordsInGroup1 = Math.floor(totalCodewords / ecTotalBlocks);
      const dataCodewordsInGroup1 = Math.floor(dataTotalCodewords / ecTotalBlocks);
      const dataCodewordsInGroup2 = dataCodewordsInGroup1 + 1;
      const ecCount = totalCodewordsInGroup1 - dataCodewordsInGroup1;
      const rs = new ReedSolomonEncoder(ecCount);
      let offset = 0;
      const dcData = new Array(ecTotalBlocks);
      const ecData = new Array(ecTotalBlocks);
      let maxDataSize = 0;
      const buffer = new Uint8Array(bitBuffer.buffer);
      for (let b = 0; b < ecTotalBlocks; b++) {
        const dataSize = b < blocksInGroup1 ? dataCodewordsInGroup1 : dataCodewordsInGroup2;
        dcData[b] = buffer.slice(offset, offset + dataSize);
        ecData[b] = rs.encode(dcData[b]);
        offset += dataSize;
        maxDataSize = Math.max(maxDataSize, dataSize);
      }
      const data = new Uint8Array(totalCodewords);
      let index = 0;
      let i, r;
      for (i = 0; i < maxDataSize; i++) {
        for (r = 0; r < ecTotalBlocks; r++) {
          if (i < dcData[r].length) {
            data[index++] = dcData[r][i];
          }
        }
      }
      for (i = 0; i < ecCount; i++) {
        for (r = 0; r < ecTotalBlocks; r++) {
          data[index++] = ecData[r][i];
        }
      }
      return data;
    }
    function createSymbol(data, version, errorCorrectionLevel, maskPattern) {
      let segments;
      if (Array.isArray(data)) {
        segments = Segments.fromArray(data);
      } else if (typeof data === "string") {
        let estimatedVersion = version;
        if (!estimatedVersion) {
          const rawSegments = Segments.rawSplit(data);
          estimatedVersion = Version.getBestVersionForData(rawSegments, errorCorrectionLevel);
        }
        segments = Segments.fromString(data, estimatedVersion || 40);
      } else {
        throw new Error("Invalid data");
      }
      const bestVersion = Version.getBestVersionForData(segments, errorCorrectionLevel);
      if (!bestVersion) {
        throw new Error("The amount of data is too big to be stored in a QR Code");
      }
      if (!version) {
        version = bestVersion;
      } else if (version < bestVersion) {
        throw new Error(
          "\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " + bestVersion + ".\n"
        );
      }
      const dataBits = createData(version, errorCorrectionLevel, segments);
      const moduleCount = Utils.getSymbolSize(version);
      const modules = new BitMatrix(moduleCount);
      setupFinderPattern(modules, version);
      setupTimingPattern(modules);
      setupAlignmentPattern(modules, version);
      setupFormatInfo(modules, errorCorrectionLevel, 0);
      if (version >= 7) {
        setupVersionInfo(modules, version);
      }
      setupData(modules, dataBits);
      if (isNaN(maskPattern)) {
        maskPattern = MaskPattern.getBestMask(
          modules,
          setupFormatInfo.bind(null, modules, errorCorrectionLevel)
        );
      }
      MaskPattern.applyMask(maskPattern, modules);
      setupFormatInfo(modules, errorCorrectionLevel, maskPattern);
      return {
        modules,
        version,
        errorCorrectionLevel,
        maskPattern,
        segments
      };
    }
    exports.create = function create(data, options) {
      if (typeof data === "undefined" || data === "") {
        throw new Error("No input text");
      }
      let errorCorrectionLevel = ECLevel.M;
      let version;
      let mask;
      if (typeof options !== "undefined") {
        errorCorrectionLevel = ECLevel.from(options.errorCorrectionLevel, ECLevel.M);
        version = Version.from(options.version);
        mask = MaskPattern.from(options.maskPattern);
        if (options.toSJISFunc) {
          Utils.setToSJISFunction(options.toSJISFunc);
        }
      }
      return createSymbol(data, version, errorCorrectionLevel, mask);
    };
  }
});

// node_modules/qrcode/lib/renderer/utils.js
var require_utils2 = __commonJS({
  "node_modules/qrcode/lib/renderer/utils.js"(exports) {
    "use strict";
    function hex2rgba(hex) {
      if (typeof hex === "number") {
        hex = hex.toString();
      }
      if (typeof hex !== "string") {
        throw new Error("Color should be defined as hex string");
      }
      let hexCode = hex.slice().replace("#", "").split("");
      if (hexCode.length < 3 || hexCode.length === 5 || hexCode.length > 8) {
        throw new Error("Invalid hex color: " + hex);
      }
      if (hexCode.length === 3 || hexCode.length === 4) {
        hexCode = Array.prototype.concat.apply([], hexCode.map(function(c) {
          return [c, c];
        }));
      }
      if (hexCode.length === 6) hexCode.push("F", "F");
      const hexValue = parseInt(hexCode.join(""), 16);
      return {
        r: hexValue >> 24 & 255,
        g: hexValue >> 16 & 255,
        b: hexValue >> 8 & 255,
        a: hexValue & 255,
        hex: "#" + hexCode.slice(0, 6).join("")
      };
    }
    exports.getOptions = function getOptions(options) {
      if (!options) options = {};
      if (!options.color) options.color = {};
      const margin = typeof options.margin === "undefined" || options.margin === null || options.margin < 0 ? 4 : options.margin;
      const width = options.width && options.width >= 21 ? options.width : void 0;
      const scale = options.scale || 4;
      return {
        width,
        scale: width ? 4 : scale,
        margin,
        color: {
          dark: hex2rgba(options.color.dark || "#000000ff"),
          light: hex2rgba(options.color.light || "#ffffffff")
        },
        type: options.type,
        rendererOpts: options.rendererOpts || {}
      };
    };
    exports.getScale = function getScale(qrSize, opts) {
      return opts.width && opts.width >= qrSize + opts.margin * 2 ? opts.width / (qrSize + opts.margin * 2) : opts.scale;
    };
    exports.getImageWidth = function getImageWidth(qrSize, opts) {
      const scale = exports.getScale(qrSize, opts);
      return Math.floor((qrSize + opts.margin * 2) * scale);
    };
    exports.qrToImageData = function qrToImageData(imgData, qr, opts) {
      const size = qr.modules.size;
      const data = qr.modules.data;
      const scale = exports.getScale(size, opts);
      const symbolSize = Math.floor((size + opts.margin * 2) * scale);
      const scaledMargin = opts.margin * scale;
      const palette = [opts.color.light, opts.color.dark];
      for (let i = 0; i < symbolSize; i++) {
        for (let j = 0; j < symbolSize; j++) {
          let posDst = (i * symbolSize + j) * 4;
          let pxColor = opts.color.light;
          if (i >= scaledMargin && j >= scaledMargin && i < symbolSize - scaledMargin && j < symbolSize - scaledMargin) {
            const iSrc = Math.floor((i - scaledMargin) / scale);
            const jSrc = Math.floor((j - scaledMargin) / scale);
            pxColor = palette[data[iSrc * size + jSrc] ? 1 : 0];
          }
          imgData[posDst++] = pxColor.r;
          imgData[posDst++] = pxColor.g;
          imgData[posDst++] = pxColor.b;
          imgData[posDst] = pxColor.a;
        }
      }
    };
  }
});

// node_modules/qrcode/lib/renderer/canvas.js
var require_canvas = __commonJS({
  "node_modules/qrcode/lib/renderer/canvas.js"(exports) {
    "use strict";
    var Utils = require_utils2();
    function clearCanvas(ctx, canvas, size) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!canvas.style) canvas.style = {};
      canvas.height = size;
      canvas.width = size;
      canvas.style.height = size + "px";
      canvas.style.width = size + "px";
    }
    function getCanvasElement() {
      try {
        return document.createElement("canvas");
      } catch (e) {
        throw new Error("You need to specify a canvas element");
      }
    }
    exports.render = function render(qrData, canvas, options) {
      let opts = options;
      let canvasEl = canvas;
      if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
        opts = canvas;
        canvas = void 0;
      }
      if (!canvas) {
        canvasEl = getCanvasElement();
      }
      opts = Utils.getOptions(opts);
      const size = Utils.getImageWidth(qrData.modules.size, opts);
      const ctx = canvasEl.getContext("2d");
      const image = ctx.createImageData(size, size);
      Utils.qrToImageData(image.data, qrData, opts);
      clearCanvas(ctx, canvasEl, size);
      ctx.putImageData(image, 0, 0);
      return canvasEl;
    };
    exports.renderToDataURL = function renderToDataURL(qrData, canvas, options) {
      let opts = options;
      if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
        opts = canvas;
        canvas = void 0;
      }
      if (!opts) opts = {};
      const canvasEl = exports.render(qrData, canvas, opts);
      const type = opts.type || "image/png";
      const rendererOpts = opts.rendererOpts || {};
      return canvasEl.toDataURL(type, rendererOpts.quality);
    };
  }
});

// node_modules/qrcode/lib/renderer/svg-tag.js
var require_svg_tag = __commonJS({
  "node_modules/qrcode/lib/renderer/svg-tag.js"(exports) {
    "use strict";
    var Utils = require_utils2();
    function getColorAttrib(color, attrib) {
      const alpha = color.a / 255;
      const str = attrib + '="' + color.hex + '"';
      return alpha < 1 ? str + " " + attrib + '-opacity="' + alpha.toFixed(2).slice(1) + '"' : str;
    }
    function svgCmd(cmd, x, y) {
      let str = cmd + x;
      if (typeof y !== "undefined") str += " " + y;
      return str;
    }
    function qrToPath(data, size, margin) {
      let path = "";
      let moveBy = 0;
      let newRow = false;
      let lineLength = 0;
      for (let i = 0; i < data.length; i++) {
        const col = Math.floor(i % size);
        const row = Math.floor(i / size);
        if (!col && !newRow) newRow = true;
        if (data[i]) {
          lineLength++;
          if (!(i > 0 && col > 0 && data[i - 1])) {
            path += newRow ? svgCmd("M", col + margin, 0.5 + row + margin) : svgCmd("m", moveBy, 0);
            moveBy = 0;
            newRow = false;
          }
          if (!(col + 1 < size && data[i + 1])) {
            path += svgCmd("h", lineLength);
            lineLength = 0;
          }
        } else {
          moveBy++;
        }
      }
      return path;
    }
    exports.render = function render(qrData, options, cb) {
      const opts = Utils.getOptions(options);
      const size = qrData.modules.size;
      const data = qrData.modules.data;
      const qrcodesize = size + opts.margin * 2;
      const bg = !opts.color.light.a ? "" : "<path " + getColorAttrib(opts.color.light, "fill") + ' d="M0 0h' + qrcodesize + "v" + qrcodesize + 'H0z"/>';
      const path = "<path " + getColorAttrib(opts.color.dark, "stroke") + ' d="' + qrToPath(data, size, opts.margin) + '"/>';
      const viewBox = 'viewBox="0 0 ' + qrcodesize + " " + qrcodesize + '"';
      const width = !opts.width ? "" : 'width="' + opts.width + '" height="' + opts.width + '" ';
      const svgTag = '<svg xmlns="http://www.w3.org/2000/svg" ' + width + viewBox + ' shape-rendering="crispEdges">' + bg + path + "</svg>\n";
      if (typeof cb === "function") {
        cb(null, svgTag);
      }
      return svgTag;
    };
  }
});

// node_modules/qrcode/lib/browser.js
var require_browser = __commonJS({
  "node_modules/qrcode/lib/browser.js"(exports) {
    "use strict";
    var canPromise = require_can_promise();
    var QRCode2 = require_qrcode();
    var CanvasRenderer = require_canvas();
    var SvgRenderer = require_svg_tag();
    function renderCanvas(renderFunc, canvas, text, opts, cb) {
      const args = [].slice.call(arguments, 1);
      const argsNum = args.length;
      const isLastArgCb = typeof args[argsNum - 1] === "function";
      if (!isLastArgCb && !canPromise()) {
        throw new Error("Callback required as last argument");
      }
      if (isLastArgCb) {
        if (argsNum < 2) {
          throw new Error("Too few arguments provided");
        }
        if (argsNum === 2) {
          cb = text;
          text = canvas;
          canvas = opts = void 0;
        } else if (argsNum === 3) {
          if (canvas.getContext && typeof cb === "undefined") {
            cb = opts;
            opts = void 0;
          } else {
            cb = opts;
            opts = text;
            text = canvas;
            canvas = void 0;
          }
        }
      } else {
        if (argsNum < 1) {
          throw new Error("Too few arguments provided");
        }
        if (argsNum === 1) {
          text = canvas;
          canvas = opts = void 0;
        } else if (argsNum === 2 && !canvas.getContext) {
          opts = text;
          text = canvas;
          canvas = void 0;
        }
        return new Promise(function(resolve, reject) {
          try {
            const data = QRCode2.create(text, opts);
            resolve(renderFunc(data, canvas, opts));
          } catch (e) {
            reject(e);
          }
        });
      }
      try {
        const data = QRCode2.create(text, opts);
        cb(null, renderFunc(data, canvas, opts));
      } catch (e) {
        cb(e);
      }
    }
    exports.create = QRCode2.create;
    exports.toCanvas = renderCanvas.bind(null, CanvasRenderer.render);
    exports.toDataURL = renderCanvas.bind(null, CanvasRenderer.renderToDataURL);
    exports.toString = renderCanvas.bind(null, function(data, _, opts) {
      return SvgRenderer.render(data, opts);
    });
  }
});

// src/app/cart/cart.ts
var import_sweetalert2 = __toESM(require_sweetalert2_all());
var _c0 = (a0) => ["/product", a0];
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.value_id;
function cart_Conditional_12_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275element(1, "span", 15);
    \u0275\u0275elementStart(2, "div", 16);
    \u0275\u0275element(3, "span", 12)(4, "span", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "span", 18);
    \u0275\u0275elementEnd();
  }
}
function cart_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "section", 9);
    \u0275\u0275repeaterCreate(2, cart_Conditional_12_For_3_Template, 6, 0, "div", 10, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "aside", 11);
    \u0275\u0275element(5, "span", 12)(6, "span", 13)(7, "span", 13)(8, "span", 14);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.loadingRows);
  }
}
function cart_Conditional_13_For_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 36);
  }
  if (rf & 2) {
    const line_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", line_r4.product.main_image, \u0275\u0275sanitizeUrl)("alt", line_r4.product.name);
  }
}
function cart_Conditional_13_For_8_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37);
    \u0275\u0275element(1, "i", 47);
    \u0275\u0275elementEnd();
  }
}
function cart_Conditional_13_For_8_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(line_r4.product.brand);
  }
}
function cart_Conditional_13_For_8_Conditional_8_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \xB7 ");
  }
}
function cart_Conditional_13_For_8_Conditional_8_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275elementStart(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, cart_Conditional_13_For_8_Conditional_8_For_2_Conditional_3_Template, 1, 0);
  }
  if (rf & 2) {
    const option_r5 = ctx.$implicit;
    const \u0275$index_87_r6 = ctx.$index;
    const \u0275$count_87_r7 = ctx.$count;
    \u0275\u0275textInterpolate1(" ", option_r5.attribute, ": ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(option_r5.value);
    \u0275\u0275advance();
    \u0275\u0275conditional(!(\u0275$index_87_r6 === \u0275$count_87_r7 - 1) ? 3 : -1);
  }
}
function cart_Conditional_13_For_8_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 40);
    \u0275\u0275repeaterCreate(1, cart_Conditional_13_For_8_Conditional_8_For_2_Template, 4, 3, null, null, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx.options);
  }
}
function cart_Conditional_13_For_8_Case_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275text(1, "Out of stock. Remove it to check out.");
    \u0275\u0275elementEnd();
  }
}
function cart_Conditional_13_For_8_Case_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275text(1, "No longer available. Remove it to check out.");
    \u0275\u0275elementEnd();
  }
}
function cart_Conditional_13_For_8_Case_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "button", 48);
    \u0275\u0275listener("click", function cart_Conditional_13_For_8_Case_14_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r8);
      const line_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.changeQuantity(line_r4, line_r4.available_quantity ?? 1));
    });
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const line_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Only ", line_r4.available_quantity, " in stock. ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.busy());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Set to ", line_r4.available_quantity, " ");
  }
}
function cart_Conditional_13_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 34)(1, "a", 35);
    \u0275\u0275conditionalCreate(2, cart_Conditional_13_For_8_Conditional_2_Template, 1, 2, "img", 36)(3, cart_Conditional_13_For_8_Conditional_3_Template, 2, 0, "div", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 38);
    \u0275\u0275conditionalCreate(5, cart_Conditional_13_For_8_Conditional_5_Template, 2, 1, "span", 39);
    \u0275\u0275elementStart(6, "h2");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, cart_Conditional_13_For_8_Conditional_8_Template, 3, 0, "p", 40);
    \u0275\u0275elementStart(9, "p");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(12, cart_Conditional_13_For_8_Case_12_Template, 2, 0, "p", 28)(13, cart_Conditional_13_For_8_Case_13_Template, 2, 0, "p", 28)(14, cart_Conditional_13_For_8_Case_14_Template, 4, 3, "p", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 41)(16, "button", 42);
    \u0275\u0275listener("click", function cart_Conditional_13_For_8_Template_button_click_16_listener() {
      const line_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.changeQuantity(line_r4, line_r4.quantity - 1));
    });
    \u0275\u0275text(17, " \u2212 ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 43);
    \u0275\u0275listener("click", function cart_Conditional_13_For_8_Template_button_click_20_listener() {
      const line_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.changeQuantity(line_r4, line_r4.quantity + 1));
    });
    \u0275\u0275text(21, " + ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "strong", 44);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "button", 45);
    \u0275\u0275listener("click", function cart_Conditional_13_For_8_Template_button_click_25_listener() {
      const line_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.removeItem(line_r4));
    });
    \u0275\u0275element(26, "i", 46);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_16_0;
    let tmp_18_0;
    const line_r4 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("has-issue", line_r4.issue);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(18, _c0, line_r4.product.slug));
    \u0275\u0275advance();
    \u0275\u0275conditional(line_r4.product.main_image ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(line_r4.product.brand ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(line_r4.product.name);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_16_0 = line_r4.variant) ? 8 : -1, tmp_16_0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(11, 14, line_r4.unit_price), " each");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_18_0 = line_r4.issue) === "out_of_stock" ? 12 : tmp_18_0 === "unavailable" ? 13 : tmp_18_0 === "insufficient_stock" ? 14 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r0.busy() || line_r4.quantity <= 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(line_r4.quantity);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.busy() || line_r4.quantity >= ctx_r0.maxFor(line_r4));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(24, 16, line_r4.line_total));
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.busy());
  }
}
function cart_Conditional_13_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275text(1, " Items with a warning are not included in the subtotal. ");
    \u0275\u0275elementEnd();
  }
}
function cart_Conditional_13_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 29);
    \u0275\u0275text(1, " Sign in to save your cart to your account. Prices are confirmed at checkout. ");
    \u0275\u0275elementEnd();
  }
}
function cart_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "section", 19)(2, "div", 20)(3, "span", 21);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 22);
    \u0275\u0275listener("click", function cart_Conditional_13_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.clearCart());
    });
    \u0275\u0275text(6, " Clear cart ");
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(7, cart_Conditional_13_For_8_Template, 27, 20, "article", 23, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "aside", 24)(10, "p", 2);
    \u0275\u0275text(11, "Order summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "h2");
    \u0275\u0275text(13, "Ready when you are.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 25)(15, "span");
    \u0275\u0275text(16, "Items");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "strong");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 26)(20, "span");
    \u0275\u0275text(21, "Subtotal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "strong");
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 27)(26, "span");
    \u0275\u0275text(27, "Delivery");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span");
    \u0275\u0275text(29, "Calculated at checkout");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(30, cart_Conditional_13_Conditional_30_Template, 2, 0, "p", 28);
    \u0275\u0275conditionalCreate(31, cart_Conditional_13_Conditional_31_Template, 2, 0, "p", 29);
    \u0275\u0275elementStart(32, "button", 30);
    \u0275\u0275listener("click", function cart_Conditional_13_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.checkout());
    });
    \u0275\u0275text(33, " Checkout ");
    \u0275\u0275element(34, "i", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "p", 32);
    \u0275\u0275element(36, "i", 33);
    \u0275\u0275text(37, " Safe and secure payment ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r0.store.itemsCount(), " item(s) in your cart");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.busy());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.store.lines());
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate(ctx_r0.store.itemsCount());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(24, 7, ctx_r0.store.subtotal()));
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r0.store.hasIssues() ? 30 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.auth.isLoggedIn() ? 31 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.busy());
  }
}
function cart_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 8)(1, "div", 49);
    \u0275\u0275element(2, "i", 50);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2");
    \u0275\u0275text(4, "Your cart is waiting.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Discover something beautiful and it will appear here.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "a", 51);
    \u0275\u0275text(8, " Explore products ");
    \u0275\u0275element(9, "i", 5);
    \u0275\u0275elementEnd()();
  }
}
var cart = class _cart {
  store = inject(CartStore);
  auth = inject(AuthService);
  router = inject(Router);
  loadingRows = [0, 1, 2];
  // True while a request is running, so buttons cannot be double-clicked
  busy = signal(false, ...ngDevMode ? [{ debugName: "busy" }] : []);
  ngOnInit() {
    this.store.refresh().subscribe();
  }
  // The most the customer can have of this line (stock or the limit of 20)
  maxFor(line) {
    return Math.min(line.available_quantity ?? CartStore.MAX_PER_ITEM, CartStore.MAX_PER_ITEM);
  }
  changeQuantity(line, quantity) {
    if (quantity < 1) {
      return;
    }
    this.run(this.store.setQuantity(line.id, quantity));
  }
  removeItem(line) {
    import_sweetalert2.default.fire({
      title: "Remove this item?",
      text: line.product.name,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, remove it"
    }).then((result) => {
      if (result.isConfirmed) {
        this.run(this.store.remove(line.id), "Item removed");
      }
    });
  }
  clearCart() {
    import_sweetalert2.default.fire({
      title: "Clear your cart?",
      text: "All items will be removed.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e76f51",
      confirmButtonText: "Clear cart"
    }).then((result) => {
      if (result.isConfirmed) {
        this.run(this.store.clear(), "Cart emptied");
      }
    });
  }
  checkout() {
    if (this.store.lines().length === 0) {
      return;
    }
    if (this.store.hasIssues()) {
      import_sweetalert2.default.fire({
        icon: "warning",
        title: "Fix your cart first",
        text: "Remove or reduce the items marked with a warning before checking out."
      });
      return;
    }
    if (!this.auth.isLoggedIn()) {
      this.router.navigateByUrl("/login");
      return;
    }
    this.router.navigateByUrl("/checkout");
  }
  // Runs a cart request, blocks the buttons meanwhile and shows errors from the API
  run(request, successMessage) {
    this.busy.set(true);
    request.pipe(finalize(() => this.busy.set(false))).subscribe({
      next: () => {
        if (successMessage) {
          showToast("success", successMessage);
        }
      },
      error: (err) => showToast("error", this.store.errorMessage(err))
    });
  }
  static \u0275fac = function cart_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _cart)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _cart, selectors: [["app-cart"]], decls: 15, vars: 1, consts: [[1, "cart-page", "container", "py-4", "py-lg-5"], [1, "cart-heading"], [1, "eyebrow"], [1, "cart-subtitle"], ["routerLink", "/product-page", 1, "continue-link"], [1, "bi", "bi-arrow-up-right"], ["role", "status", "aria-label", "Loading your cart", "aria-busy", "true", 1, "cart-loading"], [1, "cart-layout"], [1, "empty-cart"], [1, "cart-loading-items"], ["aria-hidden", "true", 1, "cart-loading-row"], ["aria-hidden", "true", 1, "cart-loading-summary"], [1, "skeleton-line", "skeleton-line--title"], [1, "skeleton-line"], [1, "skeleton-line", "skeleton-line--button"], [1, "skeleton-media"], [1, "cart-loading-copy"], [1, "skeleton-line", "skeleton-line--copy"], [1, "skeleton-line", "skeleton-line--price"], [1, "items-panel"], [1, "items-toolbar"], [1, "select-control"], ["type", "button", 1, "clear-link", 3, "click", "disabled"], [1, "cart-item", 3, "has-issue"], [1, "summary-panel"], [1, "summary-row"], [1, "summary-total"], [1, "summary-row", "muted"], [1, "item-issue"], [1, "guest-note"], ["type", "button", 1, "checkout-button", 3, "click", "disabled"], [1, "bi", "bi-arrow-right"], [1, "secure-note"], [1, "bi", "bi-shield-check"], [1, "cart-item"], [1, "item-image-link", 3, "routerLink"], [1, "item-image", 3, "src", "alt"], [1, "item-image", "item-image-empty"], [1, "item-details"], [1, "item-category"], [1, "variant-text"], [1, "quantity-control"], ["type", "button", "aria-label", "Decrease quantity", 3, "click", "disabled"], ["type", "button", "aria-label", "Increase quantity", 3, "click", "disabled"], [1, "item-total"], ["type", "button", "aria-label", "Remove item", 1, "remove-button", 3, "click", "disabled"], [1, "bi", "bi-trash3"], [1, "bi", "bi-image"], ["type", "button", 1, "issue-button", 3, "click", "disabled"], [1, "empty-icon"], [1, "bi", "bi-bag"], ["routerLink", "/product-page", 1, "checkout-button"]], template: function cart_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "main", 0)(1, "div", 1)(2, "div")(3, "p", 2);
      \u0275\u0275text(4, "Your selection");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h1");
      \u0275\u0275text(6, "Shopping cart");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 3);
      \u0275\u0275text(8, "Review your items before checking out.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "a", 4);
      \u0275\u0275text(10, " Continue shopping ");
      \u0275\u0275element(11, "i", 5);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(12, cart_Conditional_12_Template, 9, 0, "div", 6)(13, cart_Conditional_13_Template, 38, 9, "div", 7)(14, cart_Conditional_14_Template, 10, 0, "section", 8);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(12);
      \u0275\u0275conditional(ctx.store.loading() ? 12 : ctx.store.lines().length > 0 ? 13 : 14);
    }
  }, dependencies: [RouterLink, CurrencyPipe], styles: ["\n\n.cart-page[_ngcontent-%COMP%] {\n  max-width: 1180px;\n  animation: soft-fade 0.6s ease-out both;\n}\n.cart-heading[_ngcontent-%COMP%] {\n  align-items: end;\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 2rem;\n}\n.eyebrow[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.15em;\n  margin: 0 0 0.45rem;\n  text-transform: uppercase;\n}\nh1[_ngcontent-%COMP%], \nh2[_ngcontent-%COMP%] {\n  font-family: var(--font-display);\n}\nh1[_ngcontent-%COMP%] {\n  font-size: clamp(2.2rem, 5vw, 3.5rem);\n  margin: 0;\n}\n.cart-subtitle[_ngcontent-%COMP%] {\n  color: var(--muted);\n  margin: 0.45rem 0 0;\n}\n.continue-link[_ngcontent-%COMP%], \n.clear-link[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 0.82rem;\n  font-weight: 700;\n  text-decoration: none;\n}\n.continue-link[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  margin-left: 0.3rem;\n}\n.cart-layout[_ngcontent-%COMP%] {\n  align-items: start;\n  display: grid;\n  gap: 1.5rem;\n  grid-template-columns: minmax(0, 1.6fr) minmax(280px, 0.8fr);\n}\n.items-panel[_ngcontent-%COMP%], \n.summary-panel[_ngcontent-%COMP%], \n.empty-cart[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-panel);\n  box-shadow: var(--shadow-card);\n}\n.items-toolbar[_ngcontent-%COMP%] {\n  align-items: center;\n  border-bottom: 1px solid var(--line);\n  display: flex;\n  justify-content: space-between;\n  padding: 1.1rem 1.25rem;\n}\n.select-control[_ngcontent-%COMP%] {\n  align-items: center;\n  color: var(--ink);\n  display: flex;\n  font-size: 0.82rem;\n  font-weight: 700;\n  gap: 0.65rem;\n}\n.select-control[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.item-check[_ngcontent-%COMP%] {\n  accent-color: var(--accent);\n  height: 17px;\n  width: 17px;\n}\n.clear-link[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.75rem;\n}\n.cart-item[_ngcontent-%COMP%] {\n  align-items: center;\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: 20px 82px minmax(120px, 1fr) auto auto 24px;\n  padding: 1.2rem 1.25rem;\n  transition: background 0.2s ease, transform 0.2s ease;\n}\n.cart-item[_ngcontent-%COMP%]    + .cart-item[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--line);\n}\n.cart-item[_ngcontent-%COMP%]:hover {\n  background: #fffaf7;\n}\n.item-image[_ngcontent-%COMP%] {\n  background: #f3f0e9;\n  border-radius: var(--radius-control);\n  display: block;\n  height: 82px;\n  object-fit: contain;\n  padding: 0.5rem;\n  width: 82px;\n}\n.item-image-link[_ngcontent-%COMP%] {\n  display: block;\n  height: 82px;\n  width: 82px;\n}\n.item-category[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 0.63rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.item-details[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-family: var(--font-body);\n  font-size: 0.92rem;\n  font-weight: 700;\n  margin: 0.3rem 0;\n}\n.item-details[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.76rem;\n  margin: 0;\n}\n.quantity-control[_ngcontent-%COMP%] {\n  align-items: center;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  display: flex;\n  gap: 0.7rem;\n  padding: 0.25rem 0.4rem;\n}\n.quantity-control[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  color: var(--muted);\n  cursor: pointer;\n  font-size: 1rem;\n  line-height: 1;\n  padding: 0.2rem;\n}\n.quantity-control[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  color: var(--accent);\n}\n.quantity-control[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 700;\n  min-width: 14px;\n  text-align: center;\n}\n.item-total[_ngcontent-%COMP%] {\n  font-size: 0.88rem;\n  white-space: nowrap;\n}\n.remove-button[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  color: #a4a9b2;\n  cursor: pointer;\n  transition: color 0.2s ease, transform 0.2s ease;\n}\n.remove-button[_ngcontent-%COMP%]:hover {\n  color: var(--accent);\n  transform: scale(1.12);\n}\n.summary-panel[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n  position: sticky;\n  top: 100px;\n}\n.summary-panel[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.65rem;\n  margin: 0.3rem 0 1.5rem;\n}\n.summary-row[_ngcontent-%COMP%], \n.summary-total[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  font-size: 0.83rem;\n  justify-content: space-between;\n  padding: 0.65rem 0;\n}\n.summary-row.muted[_ngcontent-%COMP%] {\n  color: var(--muted);\n}\n.summary-total[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--line);\n  font-size: 1rem;\n  margin-top: 0.6rem;\n  padding: 1rem 0;\n}\n.summary-total[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 1.35rem;\n}\n.checkout-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 9px;\n  color: white;\n  cursor: pointer;\n  display: inline-flex;\n  font-size: 0.82rem;\n  font-weight: 700;\n  justify-content: center;\n  padding: 0.9rem 1rem;\n  text-decoration: none;\n  transition:\n    background 0.2s ease,\n    box-shadow 0.2s ease,\n    transform 0.2s ease;\n  width: 100%;\n}\n.checkout-button[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n  box-shadow: 0 8px 18px rgb(231 111 81 / 0.25);\n  color: white;\n  transform: translateY(-2px);\n}\n.checkout-button[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-left: 0.5rem;\n}\n.secure-note[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.7rem;\n  margin: 0.9rem 0 0;\n  text-align: center;\n}\n.secure-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #4a9b70;\n  margin-right: 0.3rem;\n}\n.empty-cart[_ngcontent-%COMP%] {\n  margin: 2rem auto;\n  max-width: 520px;\n  padding: 4rem 2rem;\n  text-align: center;\n}\n.empty-icon[_ngcontent-%COMP%] {\n  align-items: center;\n  background: #fff0ec;\n  border-radius: 50%;\n  color: var(--accent);\n  display: flex;\n  font-size: 1.5rem;\n  height: 62px;\n  justify-content: center;\n  margin: 0 auto 1.2rem;\n  width: 62px;\n}\n.empty-cart[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.7rem;\n}\n.empty-cart[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.85rem;\n  margin-bottom: 1.5rem;\n}\n.empty-cart[_ngcontent-%COMP%]   .checkout-button[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: auto;\n}\n@media (max-width: 991px) {\n  .cart-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .summary-panel[_ngcontent-%COMP%] {\n    position: static;\n  }\n}\n@media (max-width: 767px) {\n  .cart-heading[_ngcontent-%COMP%] {\n    align-items: start;\n    flex-direction: column;\n    gap: 1rem;\n  }\n  .cart-item[_ngcontent-%COMP%] {\n    grid-template-columns: 20px 64px minmax(0, 1fr) 24px;\n  }\n  .item-image[_ngcontent-%COMP%] {\n    height: 64px;\n    width: 64px;\n  }\n  .item-image-link[_ngcontent-%COMP%] {\n    height: 64px;\n    width: 64px;\n  }\n  .quantity-control[_ngcontent-%COMP%] {\n    grid-column: 3;\n    justify-self: start;\n  }\n  .item-total[_ngcontent-%COMP%] {\n    grid-column: 3;\n    grid-row: 2;\n  }\n  .remove-button[_ngcontent-%COMP%] {\n    grid-column: 4;\n    grid-row: 1;\n  }\n}\n.cart-item[_ngcontent-%COMP%] {\n  grid-template-columns: 82px minmax(120px, 1fr) auto auto 24px;\n}\n@media (max-width: 767px) {\n  .cart-item[_ngcontent-%COMP%] {\n    grid-template-columns: 64px minmax(0, 1fr) 24px;\n  }\n}\n.item-image-empty[_ngcontent-%COMP%] {\n  align-items: center;\n  color: var(--muted);\n  display: flex;\n  justify-content: center;\n}\n.item-issue[_ngcontent-%COMP%] {\n  color: #c0392b;\n  font-size: 0.76rem;\n  font-weight: 700;\n  margin: 0.4rem 0 0;\n}\n.cart-item.has-issue[_ngcontent-%COMP%] {\n  background: #fff6f4;\n}\n.issue-button[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid #c0392b;\n  border-radius: 6px;\n  color: #c0392b;\n  cursor: pointer;\n  font-size: 0.7rem;\n  font-weight: 700;\n  margin-left: 0.4rem;\n  padding: 0.15rem 0.5rem;\n}\n.guest-note[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.78rem;\n  margin: 0.75rem 0 0;\n}\n.quantity-control[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled, \n.remove-button[_ngcontent-%COMP%]:disabled, \n.clear-link[_ngcontent-%COMP%]:disabled, \n.checkout-button[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.variant-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  display: block;\n  font-size: 0.82rem;\n  margin: 0.1rem 0 0.25rem;\n}\n.variant-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--ink);\n}\n/*# sourceMappingURL=cart.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(cart, [{
    type: Component,
    args: [{ selector: "app-cart", standalone: true, imports: [CurrencyPipe, RouterLink], template: `<main class="cart-page container py-4 py-lg-5">\r
  <div class="cart-heading">\r
    <div>\r
      <p class="eyebrow">Your selection</p>\r
      <h1>Shopping cart</h1>\r
      <p class="cart-subtitle">Review your items before checking out.</p>\r
    </div>\r
    <a routerLink="/product-page" class="continue-link">\r
      Continue shopping <i class="bi bi-arrow-up-right"></i>\r
    </a>\r
  </div>\r
\r
  @if (store.loading()) {\r
  <div\r
    class="cart-loading"\r
    role="status"\r
    aria-label="Loading your cart"\r
    aria-busy="true"\r
  >\r
    <section class="cart-loading-items">\r
      @for (row of loadingRows; track row) {\r
      <div class="cart-loading-row" aria-hidden="true">\r
        <span class="skeleton-media"></span>\r
        <div class="cart-loading-copy">\r
          <span class="skeleton-line skeleton-line--title"></span>\r
          <span class="skeleton-line skeleton-line--copy"></span>\r
        </div>\r
        <span class="skeleton-line skeleton-line--price"></span>\r
      </div>\r
      }\r
    </section>\r
    <aside class="cart-loading-summary" aria-hidden="true">\r
      <span class="skeleton-line skeleton-line--title"></span>\r
      <span class="skeleton-line"></span>\r
      <span class="skeleton-line"></span>\r
      <span class="skeleton-line skeleton-line--button"></span>\r
    </aside>\r
  </div>\r
  } @else if (store.lines().length > 0) {\r
  <div class="cart-layout">\r
    <section class="items-panel">\r
      <div class="items-toolbar">\r
        <span class="select-control"\r
          >{{ store.itemsCount() }} item(s) in your cart</span\r
        >\r
        <button\r
          type="button"\r
          class="clear-link"\r
          (click)="clearCart()"\r
          [disabled]="busy()"\r
        >\r
          Clear cart\r
        </button>\r
      </div>\r
\r
      @for (line of store.lines(); track line.id) {\r
      <article class="cart-item" [class.has-issue]="line.issue">\r
        <a\r
          [routerLink]="['/product', line.product.slug]"\r
          class="item-image-link"\r
        >\r
          @if (line.product.main_image) {\r
          <img\r
            [src]="line.product.main_image"\r
            [alt]="line.product.name"\r
            class="item-image"\r
          />\r
          } @else {\r
          <div class="item-image item-image-empty">\r
            <i class="bi bi-image"></i>\r
          </div>\r
          }\r
        </a>\r
\r
        <div class="item-details">\r
          @if (line.product.brand) {\r
          <span class="item-category">{{ line.product.brand }}</span>\r
          }\r
          <h2>{{ line.product.name }}</h2>\r
          @if (line.variant; as variant) {\r
          <p class="variant-text">\r
            @for (option of variant.options; track option.value_id) { {{\r
            option.attribute }}: <strong>{{ option.value }}</strong>@if (!$last)\r
            { \xB7 } }\r
          </p>\r
          }\r
          <p>{{ line.unit_price | currency }} each</p>\r
\r
          @switch (line.issue) { @case ('out_of_stock') {\r
          <p class="item-issue">Out of stock. Remove it to check out.</p>\r
          } @case ('unavailable') {\r
          <p class="item-issue">No longer available. Remove it to check out.</p>\r
          } @case ('insufficient_stock') {\r
          <p class="item-issue">\r
            Only {{ line.available_quantity }} in stock.\r
            <button\r
              type="button"\r
              class="issue-button"\r
              (click)="changeQuantity(line, line.available_quantity ?? 1)"\r
              [disabled]="busy()"\r
            >\r
              Set to {{ line.available_quantity }}\r
            </button>\r
          </p>\r
          } }\r
        </div>\r
\r
        <div class="quantity-control">\r
          <button\r
            type="button"\r
            (click)="changeQuantity(line, line.quantity - 1)"\r
            [disabled]="busy() || line.quantity <= 1"\r
            aria-label="Decrease quantity"\r
          >\r
            \u2212\r
          </button>\r
          <span>{{ line.quantity }}</span>\r
          <button\r
            type="button"\r
            (click)="changeQuantity(line, line.quantity + 1)"\r
            [disabled]="busy() || line.quantity >= maxFor(line)"\r
            aria-label="Increase quantity"\r
          >\r
            +\r
          </button>\r
        </div>\r
\r
        <strong class="item-total">{{ line.line_total | currency }}</strong>\r
\r
        <button\r
          type="button"\r
          class="remove-button"\r
          (click)="removeItem(line)"\r
          [disabled]="busy()"\r
          aria-label="Remove item"\r
        >\r
          <i class="bi bi-trash3"></i>\r
        </button>\r
      </article>\r
      }\r
    </section>\r
\r
    <aside class="summary-panel">\r
      <p class="eyebrow">Order summary</p>\r
      <h2>Ready when you are.</h2>\r
\r
      <div class="summary-row">\r
        <span>Items</span>\r
        <strong>{{ store.itemsCount() }}</strong>\r
      </div>\r
      <div class="summary-total">\r
        <span>Subtotal</span>\r
        <strong>{{ store.subtotal() | currency }}</strong>\r
      </div>\r
      <div class="summary-row muted">\r
        <span>Delivery</span>\r
        <span>Calculated at checkout</span>\r
      </div>\r
\r
      @if (store.hasIssues()) {\r
      <p class="item-issue">\r
        Items with a warning are not included in the subtotal.\r
      </p>\r
      } @if (!auth.isLoggedIn()) {\r
      <p class="guest-note">\r
        Sign in to save your cart to your account. Prices are confirmed at\r
        checkout.\r
      </p>\r
      }\r
\r
      <button\r
        type="button"\r
        class="checkout-button"\r
        (click)="checkout()"\r
        [disabled]="busy()"\r
      >\r
        Checkout <i class="bi bi-arrow-right"></i>\r
      </button>\r
      <p class="secure-note">\r
        <i class="bi bi-shield-check"></i> Safe and secure payment\r
      </p>\r
    </aside>\r
  </div>\r
  } @else {\r
  <section class="empty-cart">\r
    <div class="empty-icon"><i class="bi bi-bag"></i></div>\r
    <h2>Your cart is waiting.</h2>\r
    <p>Discover something beautiful and it will appear here.</p>\r
    <a routerLink="/product-page" class="checkout-button">\r
      Explore products <i class="bi bi-arrow-up-right"></i>\r
    </a>\r
  </section>\r
  }\r
</main>\r
`, styles: ["/* src/app/cart/cart.css */\n.cart-page {\n  max-width: 1180px;\n  animation: soft-fade 0.6s ease-out both;\n}\n.cart-heading {\n  align-items: end;\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 2rem;\n}\n.eyebrow {\n  color: var(--accent);\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.15em;\n  margin: 0 0 0.45rem;\n  text-transform: uppercase;\n}\nh1,\nh2 {\n  font-family: var(--font-display);\n}\nh1 {\n  font-size: clamp(2.2rem, 5vw, 3.5rem);\n  margin: 0;\n}\n.cart-subtitle {\n  color: var(--muted);\n  margin: 0.45rem 0 0;\n}\n.continue-link,\n.clear-link {\n  color: var(--ink);\n  font-size: 0.82rem;\n  font-weight: 700;\n  text-decoration: none;\n}\n.continue-link i {\n  color: var(--accent);\n  margin-left: 0.3rem;\n}\n.cart-layout {\n  align-items: start;\n  display: grid;\n  gap: 1.5rem;\n  grid-template-columns: minmax(0, 1.6fr) minmax(280px, 0.8fr);\n}\n.items-panel,\n.summary-panel,\n.empty-cart {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-panel);\n  box-shadow: var(--shadow-card);\n}\n.items-toolbar {\n  align-items: center;\n  border-bottom: 1px solid var(--line);\n  display: flex;\n  justify-content: space-between;\n  padding: 1.1rem 1.25rem;\n}\n.select-control {\n  align-items: center;\n  color: var(--ink);\n  display: flex;\n  font-size: 0.82rem;\n  font-weight: 700;\n  gap: 0.65rem;\n}\n.select-control input,\n.item-check {\n  accent-color: var(--accent);\n  height: 17px;\n  width: 17px;\n}\n.clear-link {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.75rem;\n}\n.cart-item {\n  align-items: center;\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: 20px 82px minmax(120px, 1fr) auto auto 24px;\n  padding: 1.2rem 1.25rem;\n  transition: background 0.2s ease, transform 0.2s ease;\n}\n.cart-item + .cart-item {\n  border-top: 1px solid var(--line);\n}\n.cart-item:hover {\n  background: #fffaf7;\n}\n.item-image {\n  background: #f3f0e9;\n  border-radius: var(--radius-control);\n  display: block;\n  height: 82px;\n  object-fit: contain;\n  padding: 0.5rem;\n  width: 82px;\n}\n.item-image-link {\n  display: block;\n  height: 82px;\n  width: 82px;\n}\n.item-category {\n  color: var(--accent);\n  font-size: 0.63rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.item-details h2 {\n  font-family: var(--font-body);\n  font-size: 0.92rem;\n  font-weight: 700;\n  margin: 0.3rem 0;\n}\n.item-details p {\n  color: var(--muted);\n  font-size: 0.76rem;\n  margin: 0;\n}\n.quantity-control {\n  align-items: center;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  display: flex;\n  gap: 0.7rem;\n  padding: 0.25rem 0.4rem;\n}\n.quantity-control button {\n  background: none;\n  border: 0;\n  color: var(--muted);\n  cursor: pointer;\n  font-size: 1rem;\n  line-height: 1;\n  padding: 0.2rem;\n}\n.quantity-control button:hover {\n  color: var(--accent);\n}\n.quantity-control span {\n  font-size: 0.8rem;\n  font-weight: 700;\n  min-width: 14px;\n  text-align: center;\n}\n.item-total {\n  font-size: 0.88rem;\n  white-space: nowrap;\n}\n.remove-button {\n  background: none;\n  border: 0;\n  color: #a4a9b2;\n  cursor: pointer;\n  transition: color 0.2s ease, transform 0.2s ease;\n}\n.remove-button:hover {\n  color: var(--accent);\n  transform: scale(1.12);\n}\n.summary-panel {\n  padding: 1.5rem;\n  position: sticky;\n  top: 100px;\n}\n.summary-panel h2 {\n  font-size: 1.65rem;\n  margin: 0.3rem 0 1.5rem;\n}\n.summary-row,\n.summary-total {\n  align-items: center;\n  display: flex;\n  font-size: 0.83rem;\n  justify-content: space-between;\n  padding: 0.65rem 0;\n}\n.summary-row.muted {\n  color: var(--muted);\n}\n.summary-total {\n  border-top: 1px solid var(--line);\n  font-size: 1rem;\n  margin-top: 0.6rem;\n  padding: 1rem 0;\n}\n.summary-total strong {\n  color: var(--accent);\n  font-size: 1.35rem;\n}\n.checkout-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 9px;\n  color: white;\n  cursor: pointer;\n  display: inline-flex;\n  font-size: 0.82rem;\n  font-weight: 700;\n  justify-content: center;\n  padding: 0.9rem 1rem;\n  text-decoration: none;\n  transition:\n    background 0.2s ease,\n    box-shadow 0.2s ease,\n    transform 0.2s ease;\n  width: 100%;\n}\n.checkout-button:hover {\n  background: var(--accent);\n  box-shadow: 0 8px 18px rgb(231 111 81 / 0.25);\n  color: white;\n  transform: translateY(-2px);\n}\n.checkout-button i {\n  margin-left: 0.5rem;\n}\n.secure-note {\n  color: var(--muted);\n  font-size: 0.7rem;\n  margin: 0.9rem 0 0;\n  text-align: center;\n}\n.secure-note i {\n  color: #4a9b70;\n  margin-right: 0.3rem;\n}\n.empty-cart {\n  margin: 2rem auto;\n  max-width: 520px;\n  padding: 4rem 2rem;\n  text-align: center;\n}\n.empty-icon {\n  align-items: center;\n  background: #fff0ec;\n  border-radius: 50%;\n  color: var(--accent);\n  display: flex;\n  font-size: 1.5rem;\n  height: 62px;\n  justify-content: center;\n  margin: 0 auto 1.2rem;\n  width: 62px;\n}\n.empty-cart h2 {\n  font-size: 1.7rem;\n}\n.empty-cart p {\n  color: var(--muted);\n  font-size: 0.85rem;\n  margin-bottom: 1.5rem;\n}\n.empty-cart .checkout-button {\n  display: inline-flex;\n  width: auto;\n}\n@media (max-width: 991px) {\n  .cart-layout {\n    grid-template-columns: 1fr;\n  }\n  .summary-panel {\n    position: static;\n  }\n}\n@media (max-width: 767px) {\n  .cart-heading {\n    align-items: start;\n    flex-direction: column;\n    gap: 1rem;\n  }\n  .cart-item {\n    grid-template-columns: 20px 64px minmax(0, 1fr) 24px;\n  }\n  .item-image {\n    height: 64px;\n    width: 64px;\n  }\n  .item-image-link {\n    height: 64px;\n    width: 64px;\n  }\n  .quantity-control {\n    grid-column: 3;\n    justify-self: start;\n  }\n  .item-total {\n    grid-column: 3;\n    grid-row: 2;\n  }\n  .remove-button {\n    grid-column: 4;\n    grid-row: 1;\n  }\n}\n.cart-item {\n  grid-template-columns: 82px minmax(120px, 1fr) auto auto 24px;\n}\n@media (max-width: 767px) {\n  .cart-item {\n    grid-template-columns: 64px minmax(0, 1fr) 24px;\n  }\n}\n.item-image-empty {\n  align-items: center;\n  color: var(--muted);\n  display: flex;\n  justify-content: center;\n}\n.item-issue {\n  color: #c0392b;\n  font-size: 0.76rem;\n  font-weight: 700;\n  margin: 0.4rem 0 0;\n}\n.cart-item.has-issue {\n  background: #fff6f4;\n}\n.issue-button {\n  background: transparent;\n  border: 1px solid #c0392b;\n  border-radius: 6px;\n  color: #c0392b;\n  cursor: pointer;\n  font-size: 0.7rem;\n  font-weight: 700;\n  margin-left: 0.4rem;\n  padding: 0.15rem 0.5rem;\n}\n.guest-note {\n  color: var(--muted);\n  font-size: 0.78rem;\n  margin: 0.75rem 0 0;\n}\n.quantity-control button:disabled,\n.remove-button:disabled,\n.clear-link:disabled,\n.checkout-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.variant-text {\n  color: var(--muted);\n  display: block;\n  font-size: 0.82rem;\n  margin: 0.1rem 0 0.25rem;\n}\n.variant-text strong {\n  color: var(--ink);\n}\n/*# sourceMappingURL=cart.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(cart, { className: "cart", filePath: "src/app/cart/cart.ts", lineNumber: 18 });
})();

// src/app/slider/slider.ts
var Slider = class _Slider {
  static \u0275fac = function Slider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Slider)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Slider, selectors: [["app-slider"]], decls: 37, vars: 0, consts: [["id", "shopHero", 1, "carousel", "slide", "shop-hero"], [1, "carousel-indicators"], ["type", "button", "data-bs-target", "#shopHero", "data-bs-slide-to", "0", "aria-current", "true", "aria-label", "Show first promotion", 1, "active"], ["type", "button", "data-bs-target", "#shopHero", "data-bs-slide-to", "1", "aria-label", "Show second promotion"], [1, "carousel-inner"], [1, "carousel-item", "active"], ["src", "/pic1.avif", "alt", "Summer sale promotion", 1, "d-block", "w-100"], [1, "carousel-caption"], [1, "hero-kicker"], ["routerLink", "/product-page", 1, "hero-cta"], [1, "bi", "bi-arrow-up-right"], [1, "carousel-item"], ["src", "/pic2.jpg", "alt", "Featured products from the new collection", 1, "d-block", "w-100"], ["type", "button", "data-bs-target", "#shopHero", "data-bs-slide", "prev", "aria-label", "Previous promotion", 1, "carousel-control-prev"], ["aria-hidden", "true", 1, "carousel-control-prev-icon"], [1, "visually-hidden"], ["type", "button", "data-bs-target", "#shopHero", "data-bs-slide", "next", "aria-label", "Next promotion", 1, "carousel-control-next"], ["aria-hidden", "true", 1, "carousel-control-next-icon"]], template: function Slider_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275element(2, "button", 2)(3, "button", 3);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "div", 4)(5, "div", 5);
      \u0275\u0275element(6, "img", 6);
      \u0275\u0275elementStart(7, "div", 7)(8, "p", 8);
      \u0275\u0275text(9, "The seasonal edit");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "p");
      \u0275\u0275text(11, "Thoughtful finds for everyday living, curated just for you.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "a", 9);
      \u0275\u0275text(13, " Shop the sale ");
      \u0275\u0275element(14, "i", 10);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(15, "div", 11);
      \u0275\u0275element(16, "img", 12);
      \u0275\u0275elementStart(17, "div", 7)(18, "p", 8);
      \u0275\u0275text(19, "Thoughtful by design");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "h5");
      \u0275\u0275text(21, "Made to be ");
      \u0275\u0275elementStart(22, "em");
      \u0275\u0275text(23, "loved.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "p");
      \u0275\u0275text(25, "Discover pieces that bring a little more joy to your routine.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "a", 9);
      \u0275\u0275text(27, " Explore products ");
      \u0275\u0275element(28, "i", 10);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(29, "button", 13);
      \u0275\u0275element(30, "span", 14);
      \u0275\u0275elementStart(31, "span", 15);
      \u0275\u0275text(32, "Previous");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(33, "button", 16);
      \u0275\u0275element(34, "span", 17);
      \u0275\u0275elementStart(35, "span", 15);
      \u0275\u0275text(36, "Next");
      \u0275\u0275elementEnd()()();
    }
  }, dependencies: [RouterLink], styles: ["\n\n.shop-hero[_ngcontent-%COMP%] {\n  border-radius: var(--radius-panel);\n  overflow: hidden;\n  animation: soft-rise 0.75s 0.08s ease-out both;\n}\n.shop-hero[_ngcontent-%COMP%]   .carousel-item[_ngcontent-%COMP%] {\n  height: clamp(360px, 42vw, 520px);\n}\n.shop-hero[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  height: 100%;\n  object-fit: cover;\n  filter: brightness(0.7);\n  transition: transform 1.2s ease;\n}\n.shop-hero[_ngcontent-%COMP%]   .carousel-item.active[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  transform: scale(1.03);\n}\n.shop-hero[_ngcontent-%COMP%]   .carousel-caption[_ngcontent-%COMP%] {\n  bottom: 16%;\n  left: clamp(1.5rem, 9%, 6rem);\n  max-width: min(520px, calc(100% - 3rem));\n  right: auto;\n  text-align: left;\n  text-shadow: 0 2px 18px rgb(0 0 0 / 0.35);\n}\n.shop-hero[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  font-family: var(--font-display);\n  font-size: clamp(2.4rem, 5vw, 4.5rem);\n  line-height: 1.02;\n  margin-bottom: 0.75rem;\n}\n.shop-hero[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] {\n  color: #ffc6b8;\n  font-style: normal;\n}\n.shop-hero[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]:not(.hero-kicker) {\n  font-size: 1rem;\n  max-width: 360px;\n  margin-bottom: 1.25rem;\n}\n.hero-kicker[_ngcontent-%COMP%] {\n  color: #ffc6b8;\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.15em;\n  text-transform: uppercase;\n}\n.hero-cta[_ngcontent-%COMP%] {\n  align-items: center;\n  background: white;\n  border-radius: var(--radius-control);\n  color: var(--ink);\n  display: inline-flex;\n  font-size: 0.85rem;\n  font-weight: 700;\n  gap: 0.5rem;\n  padding: 0.8rem 1rem;\n  text-decoration: none;\n  text-shadow: none;\n  transition:\n    background 0.2s ease,\n    color 0.2s ease,\n    transform 0.2s ease;\n}\n.hero-cta[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n  color: white;\n  transform: translateY(-2px);\n}\n@media (max-width: 767px) {\n  .shop-hero[_ngcontent-%COMP%]   .carousel-item[_ngcontent-%COMP%] {\n    height: 380px;\n  }\n  .shop-hero[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    object-position: center;\n  }\n  .shop-hero[_ngcontent-%COMP%]   .carousel-caption[_ngcontent-%COMP%] {\n    bottom: 14%;\n    left: 1.5rem;\n    max-width: calc(100% - 3rem);\n  }\n  .shop-hero[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n    font-size: clamp(2rem, 8vw, 3rem);\n  }\n  .shop-hero[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]:not(.hero-kicker) {\n    font-size: 0.9rem;\n    max-width: 300px;\n  }\n}\n/*# sourceMappingURL=slider.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Slider, [{
    type: Component,
    args: [{ selector: "app-slider", imports: [RouterLink], template: '<div id="shopHero" class="carousel slide shop-hero">\r\n  <div class="carousel-indicators">\r\n    <button\r\n      type="button"\r\n      data-bs-target="#shopHero"\r\n      data-bs-slide-to="0"\r\n      class="active"\r\n      aria-current="true"\r\n      aria-label="Show first promotion"\r\n    ></button>\r\n    <button\r\n      type="button"\r\n      data-bs-target="#shopHero"\r\n      data-bs-slide-to="1"\r\n      aria-label="Show second promotion"\r\n    ></button>\r\n  </div>\r\n  <div class="carousel-inner">\r\n    <div class="carousel-item active">\r\n      <img src="/pic1.avif" class="d-block w-100" alt="Summer sale promotion" />\r\n      <div class="carousel-caption">\r\n        <p class="hero-kicker">The seasonal edit</p>\r\n        <p>Thoughtful finds for everyday living, curated just for you.</p>\r\n        <a routerLink="/product-page" class="hero-cta">\r\n          Shop the sale <i class="bi bi-arrow-up-right"></i>\r\n        </a>\r\n      </div>\r\n    </div>\r\n    <div class="carousel-item">\r\n      <img src="/pic2.jpg" class="d-block w-100" alt="Featured products from the new collection" />\r\n      <div class="carousel-caption">\r\n        <p class="hero-kicker">Thoughtful by design</p>\r\n        <h5>Made to be <em>loved.</em></h5>\r\n        <p>Discover pieces that bring a little more joy to your routine.</p>\r\n        <a routerLink="/product-page" class="hero-cta">\r\n          Explore products <i class="bi bi-arrow-up-right"></i>\r\n        </a>\r\n      </div>\r\n    </div>\r\n  </div>\r\n  <button\r\n    class="carousel-control-prev"\r\n    type="button"\r\n    data-bs-target="#shopHero"\r\n    data-bs-slide="prev"\r\n    aria-label="Previous promotion"\r\n  >\r\n    <span class="carousel-control-prev-icon" aria-hidden="true"></span>\r\n    <span class="visually-hidden">Previous</span>\r\n  </button>\r\n  <button\r\n    class="carousel-control-next"\r\n    type="button"\r\n    data-bs-target="#shopHero"\r\n    data-bs-slide="next"\r\n    aria-label="Next promotion"\r\n  >\r\n    <span class="carousel-control-next-icon" aria-hidden="true"></span>\r\n    <span class="visually-hidden">Next</span>\r\n  </button>\r\n</div>\r\n', styles: ["/* src/app/slider/slider.css */\n.shop-hero {\n  border-radius: var(--radius-panel);\n  overflow: hidden;\n  animation: soft-rise 0.75s 0.08s ease-out both;\n}\n.shop-hero .carousel-item {\n  height: clamp(360px, 42vw, 520px);\n}\n.shop-hero img {\n  height: 100%;\n  object-fit: cover;\n  filter: brightness(0.7);\n  transition: transform 1.2s ease;\n}\n.shop-hero .carousel-item.active img {\n  transform: scale(1.03);\n}\n.shop-hero .carousel-caption {\n  bottom: 16%;\n  left: clamp(1.5rem, 9%, 6rem);\n  max-width: min(520px, calc(100% - 3rem));\n  right: auto;\n  text-align: left;\n  text-shadow: 0 2px 18px rgb(0 0 0 / 0.35);\n}\n.shop-hero h5 {\n  font-family: var(--font-display);\n  font-size: clamp(2.4rem, 5vw, 4.5rem);\n  line-height: 1.02;\n  margin-bottom: 0.75rem;\n}\n.shop-hero h5 em {\n  color: #ffc6b8;\n  font-style: normal;\n}\n.shop-hero p:not(.hero-kicker) {\n  font-size: 1rem;\n  max-width: 360px;\n  margin-bottom: 1.25rem;\n}\n.hero-kicker {\n  color: #ffc6b8;\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.15em;\n  text-transform: uppercase;\n}\n.hero-cta {\n  align-items: center;\n  background: white;\n  border-radius: var(--radius-control);\n  color: var(--ink);\n  display: inline-flex;\n  font-size: 0.85rem;\n  font-weight: 700;\n  gap: 0.5rem;\n  padding: 0.8rem 1rem;\n  text-decoration: none;\n  text-shadow: none;\n  transition:\n    background 0.2s ease,\n    color 0.2s ease,\n    transform 0.2s ease;\n}\n.hero-cta:hover {\n  background: var(--accent);\n  color: white;\n  transform: translateY(-2px);\n}\n@media (max-width: 767px) {\n  .shop-hero .carousel-item {\n    height: 380px;\n  }\n  .shop-hero img {\n    object-position: center;\n  }\n  .shop-hero .carousel-caption {\n    bottom: 14%;\n    left: 1.5rem;\n    max-width: calc(100% - 3rem);\n  }\n  .shop-hero h5 {\n    font-size: clamp(2rem, 8vw, 3rem);\n  }\n  .shop-hero p:not(.hero-kicker) {\n    font-size: 0.9rem;\n    max-width: 300px;\n  }\n}\n/*# sourceMappingURL=slider.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Slider, { className: "Slider", filePath: "src/app/slider/slider.ts", lineNumber: 10 });
})();

// src/app/custom-pipe/to-khr-pipe.ts
var toKHRPipe = class _toKHRPipe {
  transform(amount) {
    if (!amount)
      return "\u17DB0";
    let res = amount * 4100;
    let roundedKHR = Math.round(res / 100) * 100;
    let formatted = roundedKHR.toLocaleString() + " \u17DB";
    return formatted;
  }
  static \u0275fac = function toKHRPipe_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _toKHRPipe)();
  };
  static \u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "toKHR", type: _toKHRPipe, pure: true });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(toKHRPipe, [{
    type: Pipe,
    args: [{
      name: "toKHR"
    }]
  }], null, null);
})();

// src/app/services/wishlist-store.service.ts
var WishlistStore = class _WishlistStore {
  http = inject(HttpClient);
  auth = inject(AuthService);
  apiUrl = environment.apiUrl;
  // The numbers of the saved products (used by every heart button)
  ids = signal([], ...ngDevMode ? [{ debugName: "ids" }] : []);
  // The saved products themselves (used by the Wishlist page)
  products = signal([], ...ngDevMode ? [{ debugName: "products" }] : []);
  // The number shown next to the heart in the navbar
  count = computed(() => this.ids().length, ...ngDevMode ? [{ debugName: "count" }] : []);
  constructor() {
    effect(() => {
      const user = this.auth.user();
      untracked(() => {
        if (user) {
          this.loadIds();
        } else {
          this.ids.set([]);
          this.products.set([]);
        }
      });
    });
  }
  // Is this product saved?
  has(productId) {
    return this.ids().includes(productId);
  }
  // GET /wishlist/ids: only the numbers, so it is quick
  loadIds() {
    this.http.get(`${this.apiUrl}/wishlist/ids`).subscribe({
      next: (response) => this.ids.set(response.data),
      error: () => this.ids.set([])
    });
  }
  // GET /wishlist: the full products, for the Wishlist page
  loadProducts() {
    return this.http.get(`${this.apiUrl}/wishlist`).pipe(tap((response) => {
      this.products.set(response.data);
      this.ids.set(response.data.map((product) => product.id));
    }));
  }
  // POST /wishlist/{id}: save a product
  add(productId) {
    return this.http.post(`${this.apiUrl}/wishlist/${productId}`, {}).pipe(tap(() => this.ids.update((ids) => ids.includes(productId) ? ids : [...ids, productId])));
  }
  // DELETE /wishlist/{id}: remove a product
  remove(productId) {
    return this.http.delete(`${this.apiUrl}/wishlist/${productId}`).pipe(tap(() => {
      this.ids.update((ids) => ids.filter((id) => id !== productId));
      this.products.update((products) => products.filter((product) => product.id !== productId));
    }));
  }
  static \u0275fac = function WishlistStore_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _WishlistStore)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _WishlistStore, factory: _WishlistStore.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WishlistStore, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/product-card/product-card.ts
var _c02 = (a0) => ["/product", a0];
function ProductCard_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_1_0 = ctx_r0.product().category) == null ? null : tmp_1_0.name, " ");
  }
}
function ProductCard_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 6);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r0.product().main_image, \u0275\u0275sanitizeUrl)("alt", ctx_r0.product().name);
  }
}
function ProductCard_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "span");
    \u0275\u0275text(2, "No image available");
    \u0275\u0275elementEnd()();
  }
}
function ProductCard_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-star-rating", 10);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("rating", ctx_r0.product().rating_average ?? 0)("count", ctx_r0.product().reviews_count ?? 0);
  }
}
function ProductCard_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currency");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, ctx_r0.product().price), " ");
  }
}
function ProductCard_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 16);
    \u0275\u0275text(1, " Out of stock ");
    \u0275\u0275elementEnd();
  }
}
function ProductCard_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function ProductCard_Conditional_23_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.addToCart());
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2, "Add to cart");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "i", 19);
    \u0275\u0275elementEnd();
  }
}
var ProductCard = class _ProductCard {
  // The parent page must pass a product from the Laravel API
  product = input.required(...ngDevMode ? [{ debugName: "product" }] : []);
  cart = inject(CartStore);
  wishlist = inject(WishlistStore);
  auth = inject(AuthService);
  router = inject(Router);
  // True while a wishlist request is running (stops double clicks)
  saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : []);
  // Is this product in the customer's wishlist?
  isSaved = computed(() => this.wishlist.has(this.product().id), ...ngDevMode ? [{ debugName: "isSaved" }] : []);
  addToCart() {
    this.cart.add(this.product()).subscribe({
      next: () => showToast("success", "Added to cart"),
      error: (err) => showToast("error", this.cart.errorMessage(err))
    });
  }
  // The heart button: save the product, or remove it if it is already saved
  toggleWishlist() {
    if (!this.auth.isLoggedIn()) {
      showToast("error", "Please sign in to save products.");
      this.router.navigateByUrl("/login");
      return;
    }
    if (this.saving()) {
      return;
    }
    this.saving.set(true);
    const productId = this.product().id;
    const request = this.isSaved() ? this.wishlist.remove(productId) : this.wishlist.add(productId);
    request.subscribe({
      next: () => {
        this.saving.set(false);
        showToast("success", this.isSaved() ? "Saved to your wishlist" : "Removed from your wishlist");
      },
      error: (err) => {
        this.saving.set(false);
        showToast("error", apiErrorMessage(err));
      }
    });
  }
  static \u0275fac = function ProductCard_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProductCard)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductCard, selectors: [["app-product-card"]], inputs: { product: [1, "product"] }, decls: 24, vars: 25, consts: [[1, "product-card"], [1, "card", "h-100"], [1, "category-badge"], ["type", "button", 1, "wishlist-heart", 3, "click", "disabled"], [1, "bi"], [1, "product-image-link", 3, "routerLink"], [1, "card-img-top", "pro-img", 3, "src", "alt"], [1, "no-image"], [1, "card-body"], [1, "card-title", "product-title"], [3, "rating", "count"], [1, "price-row"], [1, "price"], [1, "old-price"], [1, "price-khr"], [1, "product-description"], ["disabled", "", 1, "add-button"], [1, "add-button"], [1, "add-button", 3, "click"], [1, "bi", "bi-arrow-right"]], template: function ProductCard_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275conditionalCreate(2, ProductCard_Conditional_2_Template, 2, 1, "div", 2);
      \u0275\u0275elementStart(3, "button", 3);
      \u0275\u0275listener("click", function ProductCard_Template_button_click_3_listener() {
        return ctx.toggleWishlist();
      });
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "a", 5);
      \u0275\u0275conditionalCreate(6, ProductCard_Conditional_6_Template, 1, 2, "img", 6)(7, ProductCard_Conditional_7_Template, 3, 0, "div", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "div", 8)(9, "h5", 9);
      \u0275\u0275text(10);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(11, ProductCard_Conditional_11_Template, 1, 2, "app-star-rating", 10);
      \u0275\u0275elementStart(12, "div", 11)(13, "span", 12);
      \u0275\u0275text(14);
      \u0275\u0275pipe(15, "currency");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(16, ProductCard_Conditional_16_Template, 3, 3, "span", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "div", 14);
      \u0275\u0275text(18);
      \u0275\u0275pipe(19, "toKHR");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "p", 15);
      \u0275\u0275text(21);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(22, ProductCard_Conditional_22_Template, 2, 0, "button", 16)(23, ProductCard_Conditional_23_Template, 4, 0, "button", 17);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.product().category ? 2 : -1);
      \u0275\u0275advance();
      \u0275\u0275classProp("saved", ctx.isSaved());
      \u0275\u0275property("disabled", ctx.saving());
      \u0275\u0275attribute("aria-label", ctx.isSaved() ? "Remove from wishlist" : "Save to wishlist")("aria-pressed", ctx.isSaved());
      \u0275\u0275advance();
      \u0275\u0275classProp("bi-heart", !ctx.isSaved())("bi-heart-fill", ctx.isSaved());
      \u0275\u0275advance();
      \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(23, _c02, ctx.product().slug));
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.product().main_image ? 6 : 7);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" ", ctx.product().name, " ");
      \u0275\u0275advance();
      \u0275\u0275conditional((ctx.product().reviews_count ?? 0) > 0 ? 11 : -1);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 19, ctx.product().current_price), " ");
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.product().on_sale ? 16 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 21, ctx.product().current_price), " ");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", ctx.product().description, " ");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.product().stock_status === "out_of_stock" ? 22 : 23);
    }
  }, dependencies: [RouterLink, StarRating, CurrencyPipe, toKHRPipe], styles: ["\n\n.product-card[_ngcontent-%COMP%] {\n  height: 100%;\n}\n.product-card[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%] {\n  height: 100%;\n  border: 1px solid #e5e5e5;\n  border-radius: var(--radius-card);\n  overflow: hidden;\n  background: #ffffff;\n  position: relative;\n  transition: transform 0.25s ease, box-shadow 0.25s ease;\n}\n.product-card[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-5px);\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);\n}\n.product-image-link[_ngcontent-%COMP%] {\n  aspect-ratio: 4 / 3;\n  display: block;\n  background: #f7f7f5;\n  overflow: hidden;\n  text-decoration: none;\n}\n.pro-img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  padding: clamp(12px, 4%, 22px);\n  transition: transform 0.3s ease;\n}\n.product-card[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]:hover   .pro-img[_ngcontent-%COMP%] {\n  transform: scale(1.04);\n}\n.no-image[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  background: #f4f1eb;\n  color: #8b8b8b;\n  font-size: 0.9rem;\n}\n.category-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 12px;\n  left: 12px;\n  z-index: 2;\n  background: #222222;\n  color: #ffffff;\n  padding: 5px 10px;\n  font-size: 0.75rem;\n  border-radius: 20px;\n}\n.product-card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  padding: 18px;\n  flex: 1;\n}\n.product-title[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 600;\n  color: #222;\n  margin-bottom: 12px;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.price-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-bottom: 4px;\n}\n.price[_ngcontent-%COMP%] {\n  font-size: 1.15rem;\n  font-weight: 700;\n  color: #222;\n}\n.old-price[_ngcontent-%COMP%] {\n  color: #999;\n  font-size: 0.9rem;\n  text-decoration: line-through;\n}\n.price-khr[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  color: #777;\n  margin-bottom: 12px;\n}\n.product-description[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  color: #666;\n  line-height: 1.5;\n  margin-bottom: 18px;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.add-button[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 10px 16px;\n  border: none;\n  border-radius: 8px;\n  background: #222;\n  color: #fff;\n  font-size: 0.9rem;\n  font-weight: 500;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  margin-top: auto;\n}\n.add-button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #444;\n  transform: translateX(2px);\n}\n.add-button[_ngcontent-%COMP%]:disabled {\n  background: #d1d5db;\n  color: #6b7280;\n  cursor: not-allowed;\n  box-shadow: none;\n  transform: none;\n}\n.product-card[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%] {\n  position: relative;\n}\n.wishlist-heart[_ngcontent-%COMP%] {\n  align-items: center;\n  background: rgb(255 255 255 / 0.92);\n  border: 0;\n  border-radius: 50%;\n  box-shadow: 0 2px 8px rgb(0 0 0 / 0.15);\n  color: #6b7280;\n  cursor: pointer;\n  display: flex;\n  font-size: 1.05rem;\n  height: 2.2rem;\n  justify-content: center;\n  position: absolute;\n  right: 0.7rem;\n  top: 0.7rem;\n  width: 2.2rem;\n  z-index: 3;\n}\n.wishlist-heart[_ngcontent-%COMP%]:hover {\n  color: #e11d48;\n}\n.wishlist-heart.saved[_ngcontent-%COMP%] {\n  color: #e11d48;\n}\n.wishlist-heart[_ngcontent-%COMP%]:disabled {\n  cursor: wait;\n  opacity: 0.6;\n}\n@media (max-width: 576px) {\n  .product-card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%] {\n    padding: 14px;\n  }\n  .product-title[_ngcontent-%COMP%] {\n    font-size: 1rem;\n  }\n  .price[_ngcontent-%COMP%] {\n    font-size: 1rem;\n  }\n}\n/*# sourceMappingURL=product-card.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProductCard, [{
    type: Component,
    args: [{ selector: "app-product-card", standalone: true, imports: [CurrencyPipe, toKHRPipe, RouterLink, StarRating], template: `<div class="product-card">\r
  <div class="card h-100">\r
\r
    @if (product().category) {\r
      <div class="category-badge">\r
        {{ product().category?.name }}\r
      </div>\r
    }\r
\r
        <!-- Heart button: save to wishlist -->\r
    <button\r
      type="button"\r
      class="wishlist-heart"\r
      [class.saved]="isSaved()"\r
      [disabled]="saving()"\r
      (click)="toggleWishlist()"\r
      [attr.aria-label]="isSaved() ? 'Remove from wishlist' : 'Save to wishlist'"\r
      [attr.aria-pressed]="isSaved()"\r
    >\r
      <i class="bi" [class.bi-heart]="!isSaved()" [class.bi-heart-fill]="isSaved()"></i>\r
    </button>\r
\r
    <a\r
      [routerLink]="['/product', product().slug]"\r
      class="product-image-link"\r
    >\r
      @if (product().main_image) {\r
        <img\r
          [src]="product().main_image"\r
          class="card-img-top pro-img"\r
          [alt]="product().name"\r
        />\r
      } @else {\r
        <div class="no-image">\r
          <span>No image available</span>\r
        </div>\r
      }\r
    </a>\r
\r
    <div class="card-body">\r
\r
      <h5 class="card-title product-title">\r
        {{ product().name }}\r
      </h5>\r
            @if ((product().reviews_count ?? 0) > 0) {\r
        <app-star-rating [rating]="product().rating_average ?? 0" [count]="product().reviews_count ?? 0" />\r
      }\r
\r
      <div class="price-row">\r
        <span class="price">\r
          {{ product().current_price | currency }}\r
        </span>\r
\r
        @if (product().on_sale) {\r
          <span class="old-price">\r
            {{ product().price | currency }}\r
          </span>\r
        }\r
      </div>\r
\r
      <div class="price-khr">\r
        {{ product().current_price | toKHR }}\r
      </div>\r
\r
      <p class="product-description">\r
        {{ product().description }}\r
      </p>\r
\r
      @if (product().stock_status === 'out_of_stock') {\r
        <button class="add-button" disabled>\r
          Out of stock\r
        </button>\r
      } @else {\r
        <button class="add-button" (click)="addToCart()">\r
          <span>Add to cart</span>\r
          <i class="bi bi-arrow-right"></i>\r
        </button>\r
      }\r
\r
    </div>\r
  </div>\r
</div>`, styles: ["/* src/app/product-card/product-card.css */\n.product-card {\n  height: 100%;\n}\n.product-card .card {\n  height: 100%;\n  border: 1px solid #e5e5e5;\n  border-radius: var(--radius-card);\n  overflow: hidden;\n  background: #ffffff;\n  position: relative;\n  transition: transform 0.25s ease, box-shadow 0.25s ease;\n}\n.product-card .card:hover {\n  transform: translateY(-5px);\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);\n}\n.product-image-link {\n  aspect-ratio: 4 / 3;\n  display: block;\n  background: #f7f7f5;\n  overflow: hidden;\n  text-decoration: none;\n}\n.pro-img {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  padding: clamp(12px, 4%, 22px);\n  transition: transform 0.3s ease;\n}\n.product-card .card:hover .pro-img {\n  transform: scale(1.04);\n}\n.no-image {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  background: #f4f1eb;\n  color: #8b8b8b;\n  font-size: 0.9rem;\n}\n.category-badge {\n  position: absolute;\n  top: 12px;\n  left: 12px;\n  z-index: 2;\n  background: #222222;\n  color: #ffffff;\n  padding: 5px 10px;\n  font-size: 0.75rem;\n  border-radius: 20px;\n}\n.product-card .card-body {\n  display: flex;\n  flex-direction: column;\n  padding: 18px;\n  flex: 1;\n}\n.product-title {\n  font-size: 1.1rem;\n  font-weight: 600;\n  color: #222;\n  margin-bottom: 12px;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.price-row {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-bottom: 4px;\n}\n.price {\n  font-size: 1.15rem;\n  font-weight: 700;\n  color: #222;\n}\n.old-price {\n  color: #999;\n  font-size: 0.9rem;\n  text-decoration: line-through;\n}\n.price-khr {\n  font-size: 0.9rem;\n  color: #777;\n  margin-bottom: 12px;\n}\n.product-description {\n  font-size: 0.9rem;\n  color: #666;\n  line-height: 1.5;\n  margin-bottom: 18px;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.add-button {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 10px 16px;\n  border: none;\n  border-radius: 8px;\n  background: #222;\n  color: #fff;\n  font-size: 0.9rem;\n  font-weight: 500;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  margin-top: auto;\n}\n.add-button:hover:not(:disabled) {\n  background: #444;\n  transform: translateX(2px);\n}\n.add-button:disabled {\n  background: #d1d5db;\n  color: #6b7280;\n  cursor: not-allowed;\n  box-shadow: none;\n  transform: none;\n}\n.product-card .card {\n  position: relative;\n}\n.wishlist-heart {\n  align-items: center;\n  background: rgb(255 255 255 / 0.92);\n  border: 0;\n  border-radius: 50%;\n  box-shadow: 0 2px 8px rgb(0 0 0 / 0.15);\n  color: #6b7280;\n  cursor: pointer;\n  display: flex;\n  font-size: 1.05rem;\n  height: 2.2rem;\n  justify-content: center;\n  position: absolute;\n  right: 0.7rem;\n  top: 0.7rem;\n  width: 2.2rem;\n  z-index: 3;\n}\n.wishlist-heart:hover {\n  color: #e11d48;\n}\n.wishlist-heart.saved {\n  color: #e11d48;\n}\n.wishlist-heart:disabled {\n  cursor: wait;\n  opacity: 0.6;\n}\n@media (max-width: 576px) {\n  .product-card .card-body {\n    padding: 14px;\n  }\n  .product-title {\n    font-size: 1rem;\n  }\n  .price {\n    font-size: 1rem;\n  }\n}\n/*# sourceMappingURL=product-card.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductCard, { className: "ProductCard", filePath: "src/app/product-card/product-card.ts", lineNumber: 21 });
})();

// src/app/home/home.ts
var _forTrack02 = ($index, $item) => $item.id;
function Home_Conditional_13_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275element(1, "span", 8);
    \u0275\u0275elementStart(2, "div", 9);
    \u0275\u0275element(3, "span", 10)(4, "span", 11)(5, "span", 12)(6, "span", 13);
    \u0275\u0275elementEnd()();
  }
}
function Home_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275repeaterCreate(1, Home_Conditional_13_For_2_Template, 7, 0, "div", 7, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.skeletonCards);
  }
}
function Home_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 6);
    \u0275\u0275element(1, "i", 14);
    \u0275\u0275elementStart(2, "h2");
    \u0275\u0275text(3, "We couldn't load the products");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 15);
    \u0275\u0275listener("click", function Home_Conditional_14_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.loadProducts());
    });
    \u0275\u0275text(7, " Try again ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.errorMessage());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.loading());
  }
}
function Home_Conditional_15_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-product-card", 18);
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275property("product", item_r3);
  }
}
function Home_Conditional_15_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275repeaterCreate(1, Home_Conditional_15_Conditional_0_For_2_Template, 1, 1, "app-product-card", 18, _forTrack02);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.products());
  }
}
function Home_Conditional_15_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 17);
    \u0275\u0275element(1, "i", 19);
    \u0275\u0275elementStart(2, "h2");
    \u0275\u0275text(3, "New finds are on the way");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "There are no products to show right now. Browse the full collection soon.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "a", 20);
    \u0275\u0275text(7, "Browse products");
    \u0275\u0275elementEnd()();
  }
}
function Home_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, Home_Conditional_15_Conditional_0_Template, 3, 0, "div", 16)(1, Home_Conditional_15_Conditional_1_Template, 8, 0, "section", 17);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r0.products().length ? 0 : 1);
  }
}
var Home = class _Home {
  catalog = inject(CatalogService);
  skeletonCards = Array.from({ length: 4 });
  // Signals: the template re-renders automatically when they change
  products = signal([], ...ngDevMode ? [{ debugName: "products" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  ngOnInit() {
    this.loadProducts();
  }
  loadProducts() {
    this.loading.set(true);
    this.errorMessage.set("");
    this.catalog.getProducts({ per_page: 8, sort: "newest" }).subscribe({
      next: (response) => {
        this.products.set(response.data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error("Error loading products:", err);
        this.errorMessage.set("Check your connection and try again.");
        this.loading.set(false);
      }
    });
  }
  static \u0275fac = function Home_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Home)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Home, selectors: [["app-home"]], decls: 16, vars: 1, consts: [[1, "home-page", "container", "py-4", "py-lg-5"], [1, "section-heading"], [1, "eyebrow"], ["routerLink", "/product-page", 1, "view-all"], [1, "bi", "bi-arrow-up-right"], ["role", "status", "aria-label", "Loading products", "aria-busy", "true", 1, "product-grid", "skeleton-grid"], ["role", "alert", 1, "home-state"], ["aria-hidden", "true", 1, "skeleton-card"], [1, "skeleton-media"], [1, "skeleton-content"], [1, "skeleton-line", "skeleton-line--title"], [1, "skeleton-line", "skeleton-line--price"], [1, "skeleton-line", "skeleton-line--copy"], [1, "skeleton-line", "skeleton-line--button"], ["aria-hidden", "true", 1, "bi", "bi-cloud-slash"], ["type", "button", 1, "state-button", 3, "click", "disabled"], [1, "product-grid"], [1, "home-state"], [3, "product"], ["aria-hidden", "true", 1, "bi", "bi-bag"], ["routerLink", "/product-page", 1, "state-button"]], template: function Home_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "main", 0);
      \u0275\u0275element(1, "app-slider");
      \u0275\u0275elementStart(2, "div", 1)(3, "div")(4, "p", 2);
      \u0275\u0275text(5, "Curated for you");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "h1");
      \u0275\u0275text(7, "Find something ");
      \u0275\u0275elementStart(8, "em");
      \u0275\u0275text(9, "beautiful.");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(10, "a", 3);
      \u0275\u0275text(11, "View all products ");
      \u0275\u0275element(12, "i", 4);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(13, Home_Conditional_13_Template, 3, 0, "div", 5)(14, Home_Conditional_14_Template, 8, 2, "section", 6)(15, Home_Conditional_15_Template, 2, 1);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(13);
      \u0275\u0275conditional(ctx.loading() ? 13 : ctx.errorMessage() ? 14 : 15);
    }
  }, dependencies: [Slider, ProductCard, RouterModule, RouterLink], styles: ["\n\n.home-page[_ngcontent-%COMP%] {\n  max-width: 1240px;\n  animation: soft-fade 0.7s ease-out both;\n}\n.section-heading[_ngcontent-%COMP%] {\n  align-items: end;\n  display: flex;\n  justify-content: space-between;\n  margin: 3.5rem 0 1.5rem;\n  animation: soft-rise 0.65s 0.15s ease-out both;\n}\n.eyebrow[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.16em;\n  margin: 0 0 0.45rem;\n  text-transform: uppercase;\n}\nh1[_ngcontent-%COMP%] {\n  font-family: var(--font-display);\n  font-size: clamp(2rem, 4vw, 3rem);\n  margin: 0;\n}\nh1[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-style: normal;\n}\n.view-all[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 0.88rem;\n  font-weight: 700;\n  text-decoration: none;\n}\n.view-all[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  margin-left: 0.35rem;\n  transition: transform 0.2s ease;\n}\n.view-all[_ngcontent-%COMP%]:hover {\n  color: var(--accent);\n}\n.view-all[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%] {\n  transform: translate(3px, -3px);\n}\n.product-grid[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1.25rem;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n}\n.product-grid[_ngcontent-%COMP%]   app-product-card[_ngcontent-%COMP%] {\n  animation: soft-rise 0.55s ease-out both;\n}\n.product-grid[_ngcontent-%COMP%]   app-product-card[_ngcontent-%COMP%]:nth-child(2) {\n  animation-delay: 0.08s;\n}\n.product-grid[_ngcontent-%COMP%]   app-product-card[_ngcontent-%COMP%]:nth-child(3) {\n  animation-delay: 0.16s;\n}\n.product-grid[_ngcontent-%COMP%]   app-product-card[_ngcontent-%COMP%]:nth-child(4) {\n  animation-delay: 0.24s;\n}\n.home-state[_ngcontent-%COMP%] {\n  align-items: center;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-panel);\n  display: flex;\n  flex-direction: column;\n  margin: 2rem auto;\n  max-width: 520px;\n  padding: 2.5rem 1.5rem;\n  text-align: center;\n}\n.home-state[_ngcontent-%COMP%]    > i[_ngcontent-%COMP%] {\n  align-items: center;\n  background: var(--color-surface-subtle);\n  border-radius: 50%;\n  color: var(--accent);\n  display: flex;\n  font-size: 1.4rem;\n  height: 3.5rem;\n  justify-content: center;\n  margin-bottom: 1rem;\n  width: 3.5rem;\n}\n.home-state[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.2rem;\n  font-weight: 700;\n}\n.home-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.9rem;\n  margin: 0 0 1.25rem;\n}\n.state-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 1px solid var(--ink);\n  border-radius: var(--radius-control);\n  color: white;\n  cursor: pointer;\n  display: inline-flex;\n  font-size: 0.85rem;\n  font-weight: 700;\n  justify-content: center;\n  padding: 0.7rem 1rem;\n  text-decoration: none;\n  transition: background 0.2s ease, border-color 0.2s ease;\n}\n.state-button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent);\n  border-color: var(--accent);\n  color: white;\n}\n.state-button[_ngcontent-%COMP%]:disabled {\n  cursor: wait;\n  opacity: 0.65;\n}\n@media (max-width: 991px) {\n  .product-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 575px) {\n  .section-heading[_ngcontent-%COMP%] {\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 0.8rem;\n  }\n  .product-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 380px) {\n  .product-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=home.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Home, [{
    type: Component,
    args: [{ selector: "app-home", imports: [Slider, ProductCard, RouterModule], template: `<main class="home-page container py-4 py-lg-5">\r
  <app-slider></app-slider>\r
\r
  <div class="section-heading">\r
    <div>\r
      <p class="eyebrow">Curated for you</p>\r
      <h1>Find something <em>beautiful.</em></h1>\r
    </div>\r
    <a routerLink="/product-page" class="view-all">View all products <i class="bi bi-arrow-up-right"></i></a>\r
  </div>\r
\r
  @if (loading()) {\r
    <div class="product-grid skeleton-grid" role="status" aria-label="Loading products" aria-busy="true">\r
      @for (card of skeletonCards; track $index) {\r
        <div class="skeleton-card" aria-hidden="true">\r
          <span class="skeleton-media"></span>\r
          <div class="skeleton-content">\r
            <span class="skeleton-line skeleton-line--title"></span>\r
            <span class="skeleton-line skeleton-line--price"></span>\r
            <span class="skeleton-line skeleton-line--copy"></span>\r
            <span class="skeleton-line skeleton-line--button"></span>\r
          </div>\r
        </div>\r
      }\r
    </div>\r
  } @else if (errorMessage()) {\r
    <section class="home-state" role="alert">\r
      <i class="bi bi-cloud-slash" aria-hidden="true"></i>\r
      <h2>We couldn't load the products</h2>\r
      <p>{{ errorMessage() }}</p>\r
      <button type="button" class="state-button" (click)="loadProducts()" [disabled]="loading()">\r
        Try again\r
      </button>\r
    </section>\r
  } @else {\r
    @if (products().length) {\r
      <div class="product-grid">\r
        @for (item of products(); track item.id) {\r
          <app-product-card [product]="item"></app-product-card>\r
        }\r
      </div>\r
    } @else {\r
      <section class="home-state">\r
        <i class="bi bi-bag" aria-hidden="true"></i>\r
        <h2>New finds are on the way</h2>\r
        <p>There are no products to show right now. Browse the full collection soon.</p>\r
        <a routerLink="/product-page" class="state-button">Browse products</a>\r
      </section>\r
    }\r
  }\r
  </main>\r
`, styles: ["/* src/app/home/home.css */\n.home-page {\n  max-width: 1240px;\n  animation: soft-fade 0.7s ease-out both;\n}\n.section-heading {\n  align-items: end;\n  display: flex;\n  justify-content: space-between;\n  margin: 3.5rem 0 1.5rem;\n  animation: soft-rise 0.65s 0.15s ease-out both;\n}\n.eyebrow {\n  color: var(--accent);\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.16em;\n  margin: 0 0 0.45rem;\n  text-transform: uppercase;\n}\nh1 {\n  font-family: var(--font-display);\n  font-size: clamp(2rem, 4vw, 3rem);\n  margin: 0;\n}\nh1 em {\n  color: var(--accent);\n  font-style: normal;\n}\n.view-all {\n  color: var(--ink);\n  font-size: 0.88rem;\n  font-weight: 700;\n  text-decoration: none;\n}\n.view-all i {\n  color: var(--accent);\n  margin-left: 0.35rem;\n  transition: transform 0.2s ease;\n}\n.view-all:hover {\n  color: var(--accent);\n}\n.view-all:hover i {\n  transform: translate(3px, -3px);\n}\n.product-grid {\n  display: grid;\n  gap: 1.25rem;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n}\n.product-grid app-product-card {\n  animation: soft-rise 0.55s ease-out both;\n}\n.product-grid app-product-card:nth-child(2) {\n  animation-delay: 0.08s;\n}\n.product-grid app-product-card:nth-child(3) {\n  animation-delay: 0.16s;\n}\n.product-grid app-product-card:nth-child(4) {\n  animation-delay: 0.24s;\n}\n.home-state {\n  align-items: center;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-panel);\n  display: flex;\n  flex-direction: column;\n  margin: 2rem auto;\n  max-width: 520px;\n  padding: 2.5rem 1.5rem;\n  text-align: center;\n}\n.home-state > i {\n  align-items: center;\n  background: var(--color-surface-subtle);\n  border-radius: 50%;\n  color: var(--accent);\n  display: flex;\n  font-size: 1.4rem;\n  height: 3.5rem;\n  justify-content: center;\n  margin-bottom: 1rem;\n  width: 3.5rem;\n}\n.home-state h2 {\n  color: var(--ink);\n  font-size: 1.2rem;\n  font-weight: 700;\n}\n.home-state p {\n  color: var(--muted);\n  font-size: 0.9rem;\n  margin: 0 0 1.25rem;\n}\n.state-button {\n  background: var(--ink);\n  border: 1px solid var(--ink);\n  border-radius: var(--radius-control);\n  color: white;\n  cursor: pointer;\n  display: inline-flex;\n  font-size: 0.85rem;\n  font-weight: 700;\n  justify-content: center;\n  padding: 0.7rem 1rem;\n  text-decoration: none;\n  transition: background 0.2s ease, border-color 0.2s ease;\n}\n.state-button:hover:not(:disabled) {\n  background: var(--accent);\n  border-color: var(--accent);\n  color: white;\n}\n.state-button:disabled {\n  cursor: wait;\n  opacity: 0.65;\n}\n@media (max-width: 991px) {\n  .product-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 575px) {\n  .section-heading {\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 0.8rem;\n  }\n  .product-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 380px) {\n  .product-grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=home.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Home, { className: "Home", filePath: "src/app/home/home.ts", lineNumber: 14 });
})();

// src/app/contact/contact.ts
var Contact = class _Contact {
  static \u0275fac = function Contact_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Contact)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Contact, selectors: [["app-contact"]], decls: 83, vars: 0, consts: [[1, "contact-page", "container", "py-4", "py-lg-5"], [1, "contact-hero"], [1, "eyebrow"], [1, "hero-copy"], [1, "contact-layout"], [1, "info-card"], [1, "info-card-top"], [1, "contact-list"], ["href", "https://maps.google.com/?q=Phnom+Penh", 1, "contact-item"], [1, "contact-icon"], [1, "bi", "bi-geo-alt"], ["href", "tel:+85512345678", 1, "contact-item"], [1, "bi", "bi-telephone"], ["href", "mailto:trylyhak061@gmail.com", 1, "contact-item"], [1, "bi", "bi-envelope"], [1, "social-links"], ["href", "#", "aria-label", "Facebook"], [1, "bi", "bi-facebook"], ["href", "#", "aria-label", "Twitter"], [1, "bi", "bi-twitter-x"], ["href", "#", "aria-label", "Instagram"], [1, "bi", "bi-instagram"], [1, "form-card"], [1, "form-heading"], [3, "submit"], [1, "form-row"], [1, "field"], ["for", "name"], ["type", "text", "id", "name", "placeholder", "Jane Smith", "required", ""], ["for", "email"], ["type", "email", "id", "email", "placeholder", "jane@example.com", "required", ""], ["for", "message"], ["id", "message", "rows", "5", "placeholder", "How can we help?", "required", ""], ["type", "submit", 1, "send-button"], [1, "bi", "bi-arrow-up-right"], [1, "map-container"], [1, "map-heading"], ["src", \u0275\u0275trustConstantResourceUrl`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.476123022045!2d104.92310327481727!3d11.570327288640342!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109514d5d3e2c13%3A0xd35b548b8a9f5d7a!2sPhnom%20Penh!5e0!3m2!1sen!2skh!4v1675862345678!5m2!1sen!2skh`, "width", "100%", "height", "350", "title", "Map showing our Phnom Penh location", "allowfullscreen", "", "loading", "lazy", 2, "border", "0"]], template: function Contact_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "main", 0)(1, "header", 1)(2, "p", 2);
      \u0275\u0275text(3, "We would love to hear from you");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(4, "h1");
      \u0275\u0275text(5, "Let\u2019s start a ");
      \u0275\u0275domElementStart(6, "em");
      \u0275\u0275text(7, "conversation.");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(8, "p", 3);
      \u0275\u0275text(9, " Have a question about an order, a product, or just want to say hello? Our team is here to help. ");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(10, "div", 4)(11, "section", 5)(12, "div", 6)(13, "p", 2);
      \u0275\u0275text(14, "Get in touch");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(15, "h2");
      \u0275\u0275text(16, "We\u2019re here for you.");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(17, "p");
      \u0275\u0275text(18, "Drop us a line and we\u2019ll get back to you within one business day.");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(19, "div", 7)(20, "a", 8)(21, "span", 9);
      \u0275\u0275domElement(22, "i", 10);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(23, "span")(24, "small");
      \u0275\u0275text(25, "Visit us");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(26, "strong");
      \u0275\u0275text(27, "Khan Kombul, Phnom Penh");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(28, "a", 11)(29, "span", 9);
      \u0275\u0275domElement(30, "i", 12);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(31, "span")(32, "small");
      \u0275\u0275text(33, "Call us");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(34, "strong");
      \u0275\u0275text(35, "+855 612 420 10");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(36, "a", 13)(37, "span", 9);
      \u0275\u0275domElement(38, "i", 14);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(39, "span")(40, "small");
      \u0275\u0275text(41, "Email us");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(42, "strong");
      \u0275\u0275text(43, "trylyhak061@gmail.com");
      \u0275\u0275domElementEnd()()()();
      \u0275\u0275domElementStart(44, "div", 15)(45, "span");
      \u0275\u0275text(46, "Follow along");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(47, "a", 16);
      \u0275\u0275domElement(48, "i", 17);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(49, "a", 18);
      \u0275\u0275domElement(50, "i", 19);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(51, "a", 20);
      \u0275\u0275domElement(52, "i", 21);
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(53, "section", 22)(54, "div", 23)(55, "p", 2);
      \u0275\u0275text(56, "Send a message");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(57, "h2");
      \u0275\u0275text(58, "Tell us what\u2019s on your mind.");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(59, "form", 24);
      \u0275\u0275domListener("submit", function Contact_Template_form_submit_59_listener($event) {
        return $event.preventDefault();
      });
      \u0275\u0275domElementStart(60, "div", 25)(61, "div", 26)(62, "label", 27);
      \u0275\u0275text(63, "Your name");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElement(64, "input", 28);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(65, "div", 26)(66, "label", 29);
      \u0275\u0275text(67, "Email address");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElement(68, "input", 30);
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(69, "div", 26)(70, "label", 31);
      \u0275\u0275text(71, "Message");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElement(72, "textarea", 32);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(73, "button", 33);
      \u0275\u0275text(74, " Send message ");
      \u0275\u0275domElement(75, "i", 34);
      \u0275\u0275domElementEnd()()()();
      \u0275\u0275domElementStart(76, "section", 35)(77, "div", 36)(78, "p", 2);
      \u0275\u0275text(79, "Find us");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(80, "h2");
      \u0275\u0275text(81, "Come say hello.");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElement(82, "iframe", 37);
      \u0275\u0275domElementEnd()();
    }
  }, styles: ["\n\n.contact-page[_ngcontent-%COMP%] {\n  max-width: 1180px;\n  animation: soft-fade 0.6s ease-out both;\n}\n.contact-hero[_ngcontent-%COMP%] {\n  margin: 1rem auto 3rem;\n  max-width: 680px;\n  text-align: center;\n}\n.eyebrow[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.15em;\n  margin: 0 0 0.55rem;\n  text-transform: uppercase;\n}\nh1[_ngcontent-%COMP%], \nh2[_ngcontent-%COMP%] {\n  font-family: var(--font-display);\n}\nh1[_ngcontent-%COMP%] {\n  font-size: clamp(2.4rem, 5vw, 4rem);\n  line-height: 1.05;\n  margin: 0;\n}\nh1[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-style: normal;\n}\n.hero-copy[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.95rem;\n  line-height: 1.7;\n  margin: 1rem auto 0;\n  max-width: 510px;\n}\n.contact-layout[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1.25rem;\n  grid-template-columns: 0.85fr 1.15fr;\n}\n.info-card[_ngcontent-%COMP%], \n.form-card[_ngcontent-%COMP%], \n.map-container[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 18px;\n  box-shadow: 0 10px 28px rgb(23 32 51 / 0.05);\n}\n.info-card[_ngcontent-%COMP%] {\n  background: var(--ink);\n  color: white;\n  display: flex;\n  flex-direction: column;\n  padding: clamp(1.5rem, 4vw, 2.5rem);\n}\n.info-card[_ngcontent-%COMP%]   .eyebrow[_ngcontent-%COMP%] {\n  color: #ffc6b8;\n}\n.info-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], \n.form-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], \n.map-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: clamp(1.6rem, 3vw, 2.2rem);\n  margin: 0;\n}\n.info-card-top[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%]:last-child {\n  color: #aab2c0;\n  font-size: 0.82rem;\n  line-height: 1.6;\n  margin: 0.8rem 0 1.8rem;\n}\n.contact-list[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.9rem;\n}\n.contact-item[_ngcontent-%COMP%] {\n  align-items: center;\n  color: white;\n  display: flex;\n  gap: 0.8rem;\n  text-decoration: none;\n  transition: color 0.2s ease, transform 0.2s ease;\n}\n.contact-item[_ngcontent-%COMP%]:hover {\n  color: #ffc6b8;\n  transform: translateX(4px);\n}\n.contact-icon[_ngcontent-%COMP%] {\n  align-items: center;\n  background: #2a354a;\n  border-radius: 10px;\n  color: #ffc6b8;\n  display: flex;\n  height: 38px;\n  justify-content: center;\n  width: 38px;\n}\n.contact-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:last-child {\n  display: grid;\n  gap: 0.15rem;\n}\n.contact-item[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #aab2c0;\n  font-size: 0.68rem;\n}\n.contact-item[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 500;\n}\n.social-links[_ngcontent-%COMP%] {\n  align-items: center;\n  border-top: 1px solid #344057;\n  display: flex;\n  gap: 0.8rem;\n  margin-top: auto;\n  padding-top: 1.5rem;\n}\n.social-links[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #aab2c0;\n  font-size: 0.7rem;\n  margin-right: auto;\n}\n.social-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #aab2c0;\n  font-size: 1rem;\n  transition: color 0.2s ease, transform 0.2s ease;\n}\n.social-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  color: #ffc6b8;\n  transform: translateY(-2px);\n}\n.form-card[_ngcontent-%COMP%] {\n  padding: clamp(1.5rem, 4vw, 2.5rem);\n}\n.form-heading[_ngcontent-%COMP%] {\n  margin-bottom: 1.8rem;\n}\n.form-row[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: 1fr 1fr;\n}\n.field[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.45rem;\n  margin-bottom: 1.1rem;\n}\n.field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  background: #faf9f6;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.82rem;\n  outline: 0;\n  padding: 0.8rem 0.9rem;\n  resize: vertical;\n  transition:\n    background 0.2s ease,\n    border-color 0.2s ease,\n    box-shadow 0.2s ease;\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  background: white;\n  border-color: #f2b5a5;\n  box-shadow: 0 0 0 4px rgb(231 111 81 / 0.1);\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder, \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]::placeholder {\n  color: #a0a5ae;\n}\n.send-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.85rem 1.1rem;\n  transition:\n    background 0.2s ease,\n    box-shadow 0.2s ease,\n    transform 0.2s ease;\n}\n.send-button[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n  box-shadow: 0 8px 18px rgb(231 111 81 / 0.25);\n  transform: translateY(-2px);\n}\n.send-button[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-left: 0.4rem;\n}\n.map-container[_ngcontent-%COMP%] {\n  margin-top: 1.25rem;\n  overflow: hidden;\n  padding: 1.5rem;\n}\n.map-heading[_ngcontent-%COMP%] {\n  margin-bottom: 1.2rem;\n}\n.map-container[_ngcontent-%COMP%]   iframe[_ngcontent-%COMP%] {\n  border-radius: 12px;\n  display: block;\n  filter: saturate(0.75);\n}\n@media (max-width: 767px) {\n  .contact-layout[_ngcontent-%COMP%], \n   .form-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .info-card[_ngcontent-%COMP%] {\n    min-height: 430px;\n  }\n  .map-container[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n}\n/*# sourceMappingURL=contact.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Contact, [{
    type: Component,
    args: [{ selector: "app-contact", imports: [], template: '<main class="contact-page container py-4 py-lg-5">\r\n  <header class="contact-hero">\r\n    <p class="eyebrow">We would love to hear from you</p>\r\n    <h1>Let\u2019s start a <em>conversation.</em></h1>\r\n    <p class="hero-copy">\r\n      Have a question about an order, a product, or just want to say hello?\r\n      Our team is here to help.\r\n    </p>\r\n  </header>\r\n\r\n  <div class="contact-layout">\r\n    <section class="info-card">\r\n      <div class="info-card-top">\r\n        <p class="eyebrow">Get in touch</p>\r\n        <h2>We\u2019re here for you.</h2>\r\n        <p>Drop us a line and we\u2019ll get back to you within one business day.</p>\r\n      </div>\r\n\r\n      <div class="contact-list">\r\n        <a href="https://maps.google.com/?q=Phnom+Penh" class="contact-item">\r\n          <span class="contact-icon"><i class="bi bi-geo-alt"></i></span>\r\n          <span><small>Visit us</small><strong>Khan Kombul, Phnom Penh</strong></span>\r\n        </a>\r\n        <a href="tel:+85512345678" class="contact-item">\r\n          <span class="contact-icon"><i class="bi bi-telephone"></i></span>\r\n          <span><small>Call us</small><strong>+855 612 420 10</strong></span>\r\n        </a>\r\n        <a href="mailto:trylyhak061@gmail.com" class="contact-item">\r\n          <span class="contact-icon"><i class="bi bi-envelope"></i></span>\r\n          <span><small>Email us</small><strong>trylyhak061@gmail.com</strong></span>\r\n        </a>\r\n      </div>\r\n\r\n      <div class="social-links">\r\n        <span>Follow along</span>\r\n        <a href="#" aria-label="Facebook"><i class="bi bi-facebook"></i></a>\r\n        <a href="#" aria-label="Twitter"><i class="bi bi-twitter-x"></i></a>\r\n        <a href="#" aria-label="Instagram"><i class="bi bi-instagram"></i></a>\r\n      </div>\r\n    </section>\r\n\r\n    <section class="form-card">\r\n      <div class="form-heading">\r\n        <p class="eyebrow">Send a message</p>\r\n        <h2>Tell us what\u2019s on your mind.</h2>\r\n      </div>\r\n      <form (submit)="$event.preventDefault()">\r\n        <div class="form-row">\r\n          <div class="field">\r\n            <label for="name">Your name</label>\r\n            <input type="text" id="name" placeholder="Jane Smith" required />\r\n          </div>\r\n          <div class="field">\r\n            <label for="email">Email address</label>\r\n            <input type="email" id="email" placeholder="jane@example.com" required />\r\n          </div>\r\n        </div>\r\n        <div class="field">\r\n          <label for="message">Message</label>\r\n          <textarea id="message" rows="5" placeholder="How can we help?" required></textarea>\r\n        </div>\r\n        <button type="submit" class="send-button">\r\n          Send message <i class="bi bi-arrow-up-right"></i>\r\n        </button>\r\n      </form>\r\n    </section>\r\n  </div>\r\n\r\n  <section class="map-container">\r\n    <div class="map-heading">\r\n      <p class="eyebrow">Find us</p>\r\n      <h2>Come say hello.</h2>\r\n    </div>\r\n    <iframe\r\n      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.476123022045!2d104.92310327481727!3d11.570327288640342!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109514d5d3e2c13%3A0xd35b548b8a9f5d7a!2sPhnom%20Penh!5e0!3m2!1sen!2skh!4v1675862345678!5m2!1sen!2skh"\r\n      width="100%"\r\n      height="350"\r\n      style="border: 0"\r\n      title="Map showing our Phnom Penh location"\r\n      allowfullscreen=""\r\n      loading="lazy"\r\n    >\r\n    </iframe>\r\n  </section>\r\n</main>\r\n', styles: ["/* src/app/contact/contact.css */\n.contact-page {\n  max-width: 1180px;\n  animation: soft-fade 0.6s ease-out both;\n}\n.contact-hero {\n  margin: 1rem auto 3rem;\n  max-width: 680px;\n  text-align: center;\n}\n.eyebrow {\n  color: var(--accent);\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.15em;\n  margin: 0 0 0.55rem;\n  text-transform: uppercase;\n}\nh1,\nh2 {\n  font-family: var(--font-display);\n}\nh1 {\n  font-size: clamp(2.4rem, 5vw, 4rem);\n  line-height: 1.05;\n  margin: 0;\n}\nh1 em {\n  color: var(--accent);\n  font-style: normal;\n}\n.hero-copy {\n  color: var(--muted);\n  font-size: 0.95rem;\n  line-height: 1.7;\n  margin: 1rem auto 0;\n  max-width: 510px;\n}\n.contact-layout {\n  display: grid;\n  gap: 1.25rem;\n  grid-template-columns: 0.85fr 1.15fr;\n}\n.info-card,\n.form-card,\n.map-container {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 18px;\n  box-shadow: 0 10px 28px rgb(23 32 51 / 0.05);\n}\n.info-card {\n  background: var(--ink);\n  color: white;\n  display: flex;\n  flex-direction: column;\n  padding: clamp(1.5rem, 4vw, 2.5rem);\n}\n.info-card .eyebrow {\n  color: #ffc6b8;\n}\n.info-card h2,\n.form-card h2,\n.map-heading h2 {\n  font-size: clamp(1.6rem, 3vw, 2.2rem);\n  margin: 0;\n}\n.info-card-top > p:last-child {\n  color: #aab2c0;\n  font-size: 0.82rem;\n  line-height: 1.6;\n  margin: 0.8rem 0 1.8rem;\n}\n.contact-list {\n  display: grid;\n  gap: 0.9rem;\n}\n.contact-item {\n  align-items: center;\n  color: white;\n  display: flex;\n  gap: 0.8rem;\n  text-decoration: none;\n  transition: color 0.2s ease, transform 0.2s ease;\n}\n.contact-item:hover {\n  color: #ffc6b8;\n  transform: translateX(4px);\n}\n.contact-icon {\n  align-items: center;\n  background: #2a354a;\n  border-radius: 10px;\n  color: #ffc6b8;\n  display: flex;\n  height: 38px;\n  justify-content: center;\n  width: 38px;\n}\n.contact-item span:last-child {\n  display: grid;\n  gap: 0.15rem;\n}\n.contact-item small {\n  color: #aab2c0;\n  font-size: 0.68rem;\n}\n.contact-item strong {\n  font-size: 0.8rem;\n  font-weight: 500;\n}\n.social-links {\n  align-items: center;\n  border-top: 1px solid #344057;\n  display: flex;\n  gap: 0.8rem;\n  margin-top: auto;\n  padding-top: 1.5rem;\n}\n.social-links span {\n  color: #aab2c0;\n  font-size: 0.7rem;\n  margin-right: auto;\n}\n.social-links a {\n  color: #aab2c0;\n  font-size: 1rem;\n  transition: color 0.2s ease, transform 0.2s ease;\n}\n.social-links a:hover {\n  color: #ffc6b8;\n  transform: translateY(-2px);\n}\n.form-card {\n  padding: clamp(1.5rem, 4vw, 2.5rem);\n}\n.form-heading {\n  margin-bottom: 1.8rem;\n}\n.form-row {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: 1fr 1fr;\n}\n.field {\n  display: grid;\n  gap: 0.45rem;\n  margin-bottom: 1.1rem;\n}\n.field label {\n  color: var(--ink);\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n.field input,\n.field textarea {\n  background: #faf9f6;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.82rem;\n  outline: 0;\n  padding: 0.8rem 0.9rem;\n  resize: vertical;\n  transition:\n    background 0.2s ease,\n    border-color 0.2s ease,\n    box-shadow 0.2s ease;\n}\n.field input:focus,\n.field textarea:focus {\n  background: white;\n  border-color: #f2b5a5;\n  box-shadow: 0 0 0 4px rgb(231 111 81 / 0.1);\n}\n.field input::placeholder,\n.field textarea::placeholder {\n  color: #a0a5ae;\n}\n.send-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.85rem 1.1rem;\n  transition:\n    background 0.2s ease,\n    box-shadow 0.2s ease,\n    transform 0.2s ease;\n}\n.send-button:hover {\n  background: var(--accent);\n  box-shadow: 0 8px 18px rgb(231 111 81 / 0.25);\n  transform: translateY(-2px);\n}\n.send-button i {\n  margin-left: 0.4rem;\n}\n.map-container {\n  margin-top: 1.25rem;\n  overflow: hidden;\n  padding: 1.5rem;\n}\n.map-heading {\n  margin-bottom: 1.2rem;\n}\n.map-container iframe {\n  border-radius: 12px;\n  display: block;\n  filter: saturate(0.75);\n}\n@media (max-width: 767px) {\n  .contact-layout,\n  .form-row {\n    grid-template-columns: 1fr;\n  }\n  .info-card {\n    min-height: 430px;\n  }\n  .map-container {\n    padding: 1rem;\n  }\n}\n/*# sourceMappingURL=contact.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Contact, { className: "Contact", filePath: "src/app/contact/contact.ts", lineNumber: 9 });
})();

// src/app/product-page/product-page.ts
var _c03 = () => [];
var _forTrack03 = ($index, $item) => $item.id;
function ProductPage_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1, " Results for ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1('"', ctx_r1.searchTerm(), '"');
  }
}
function ProductPage_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1, " Discover products selected for your everyday lifestyle. ");
    \u0275\u0275elementEnd();
  }
}
function ProductPage_For_27_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const child_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", child_r3.slug)("selected", ctx_r1.selectedCategory() === child_r3.slug);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u2014 ", child_r3.name, " ");
  }
}
function ProductPage_For_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(2, ProductPage_For_27_For_3_Template, 2, 3, "option", 33, _forTrack03);
  }
  if (rf & 2) {
    const category_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("value", category_r4.slug)("selected", ctx_r1.selectedCategory() === category_r4.slug);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", category_r4.name, " ");
    \u0275\u0275advance();
    \u0275\u0275repeater(category_r4.children ?? \u0275\u0275pureFunction0(3, _c03));
  }
}
function ProductPage_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 34);
    \u0275\u0275listener("click", function ProductPage_Conditional_57_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearFilters());
    });
    \u0275\u0275element(1, "i", 35);
    \u0275\u0275text(2, " Reset ");
    \u0275\u0275elementEnd();
  }
}
function ProductPage_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275element(1, "i", 36);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.priceError(), " ");
  }
}
function ProductPage_Conditional_60_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37);
    \u0275\u0275element(1, "span", 38);
    \u0275\u0275elementStart(2, "div", 39);
    \u0275\u0275element(3, "span", 40)(4, "span", 41)(5, "span", 42)(6, "span", 43);
    \u0275\u0275elementEnd()();
  }
}
function ProductPage_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275repeaterCreate(1, ProductPage_Conditional_60_For_2_Template, 7, 0, "div", 37, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.skeletonCards);
  }
}
function ProductPage_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275element(1, "i", 36);
    \u0275\u0275elementStart(2, "h3");
    \u0275\u0275text(3, "Something went wrong");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.errorMessage());
  }
}
function ProductPage_Conditional_62_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-product-card", 46);
  }
  if (rf & 2) {
    const item_r8 = ctx.$implicit;
    \u0275\u0275property("product", item_r8);
  }
}
function ProductPage_Conditional_62_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "nav", 47)(1, "button", 48);
    \u0275\u0275listener("click", function ProductPage_Conditional_62_Conditional_9_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goToPage(ctx_r1.currentPage() - 1));
    });
    \u0275\u0275element(2, "i", 49);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Previous");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 50)(6, "span", 51);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 52);
    \u0275\u0275text(9, "/");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "button", 48);
    \u0275\u0275listener("click", function ProductPage_Conditional_62_Conditional_9_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goToPage(ctx_r1.currentPage() + 1));
    });
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275text(14, "Next");
    \u0275\u0275elementEnd();
    \u0275\u0275element(15, "i", 53);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.currentPage() === 1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.currentPage());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.lastPage());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.currentPage() === ctx_r1.lastPage());
  }
}
function ProductPage_Conditional_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44)(1, "span");
    \u0275\u0275text(2, " Showing ");
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " products ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 45);
    \u0275\u0275repeaterCreate(7, ProductPage_Conditional_62_For_8_Template, 1, 1, "app-product-card", 46, _forTrack03);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(9, ProductPage_Conditional_62_Conditional_9_Template, 16, 4, "nav", 47);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.products().length);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.products());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.lastPage() > 1 ? 9 : -1);
  }
}
function ProductPage_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 32)(1, "div", 54);
    \u0275\u0275element(2, "i", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2");
    \u0275\u0275text(4, "No products found");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, " We couldn't find anything matching your search or filters. Try changing your search or filter criteria. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 56);
    \u0275\u0275listener("click", function ProductPage_Conditional_63_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearFilters());
    });
    \u0275\u0275element(8, "i", 35);
    \u0275\u0275text(9, " Clear filters ");
    \u0275\u0275elementEnd()();
  }
}
var ProductPage = class _ProductPage {
  catalog = inject(CatalogService);
  route = inject(ActivatedRoute);
  router = inject(Router);
  skeletonCards = Array.from({ length: 8 });
  // Signals: the template updates automatically when they change
  products = signal([], ...ngDevMode ? [{ debugName: "products" }] : []);
  categories = signal([], ...ngDevMode ? [{ debugName: "categories" }] : []);
  searchTerm = signal("", ...ngDevMode ? [{ debugName: "searchTerm" }] : []);
  selectedCategory = signal("", ...ngDevMode ? [{ debugName: "selectedCategory" }] : []);
  // category slug, '' = all
  selectedSort = signal("newest", ...ngDevMode ? [{ debugName: "selectedSort" }] : []);
  minPrice = signal("", ...ngDevMode ? [{ debugName: "minPrice" }] : []);
  maxPrice = signal("", ...ngDevMode ? [{ debugName: "maxPrice" }] : []);
  priceError = signal("", ...ngDevMode ? [{ debugName: "priceError" }] : []);
  total = signal(0, ...ngDevMode ? [{ debugName: "total" }] : []);
  currentPage = signal(1, ...ngDevMode ? [{ debugName: "currentPage" }] : []);
  lastPage = signal(1, ...ngDevMode ? [{ debugName: "lastPage" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  ngOnInit() {
    this.catalog.getCategories().subscribe({
      next: (categories) => this.categories.set(categories),
      error: (err) => console.error("Error loading categories:", err)
    });
    this.route.queryParamMap.subscribe((params) => {
      this.searchTerm.set(params.get("search")?.trim() ?? "");
      this.selectedCategory.set(params.get("category") ?? "");
      this.minPrice.set(params.get("min_price") ?? "");
      this.maxPrice.set(params.get("max_price") ?? "");
      const sort = params.get("sort");
      this.selectedSort.set(sort === "price_asc" || sort === "price_desc" ? sort : "newest");
      this.currentPage.set(1);
      this.loadProducts();
    });
  }
  loadProducts() {
    this.loading.set(true);
    this.errorMessage.set("");
    this.catalog.getProducts({
      search: this.searchTerm(),
      category: this.selectedCategory(),
      sort: this.selectedSort(),
      min_price: this.minPrice() ? Number(this.minPrice()) : void 0,
      max_price: this.maxPrice() ? Number(this.maxPrice()) : void 0,
      page: this.currentPage(),
      per_page: 12
    }).subscribe({
      next: (response) => {
        this.products.set(response.data);
        this.total.set(response.meta.total);
        this.lastPage.set(response.meta.last_page);
        this.loading.set(false);
      },
      error: (err) => {
        console.error("Error loading products:", err);
        this.errorMessage.set("Could not load products. Please try again later.");
        this.loading.set(false);
      }
    });
  }
  // Called by the category dropdown
  onCategoryChange(event) {
    const slug = event.target.value;
    this.updateFilters({ category: slug || null });
  }
  // Called by the sort dropdown
  onSortChange(event) {
    const sort = event.target.value;
    this.updateFilters({ sort: sort === "newest" ? null : sort });
  }
  // "Clear filters" keeps the search word but removes category and sort
  clearFilters() {
    this.priceError.set("");
    this.updateFilters({
      category: null,
      sort: null,
      min_price: null,
      max_price: null
    });
  }
  // Called by the Apply button (or the Enter key) in the price boxes
  applyPrice(minValue, maxValue) {
    const min = minValue.trim();
    const max = maxValue.trim();
    const isInvalid = (value) => value !== "" && (isNaN(Number(value)) || Number(value) < 0);
    if (isInvalid(min) || isInvalid(max)) {
      this.priceError.set("Please enter a valid price (0 or more).");
      return;
    }
    if (min !== "" && max !== "" && Number(min) > Number(max)) {
      this.priceError.set("The minimum price cannot be higher than the maximum price.");
      return;
    }
    this.priceError.set("");
    this.updateFilters({ min_price: min || null, max_price: max || null });
  }
  // Changes only the given parts of the address. A null value removes that part.
  updateFilters(changes) {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: changes,
      queryParamsHandling: "merge"
    });
  }
  // Used by the Previous / Next buttons
  goToPage(page) {
    if (page < 1 || page > this.lastPage()) {
      return;
    }
    this.currentPage.set(page);
    this.loadProducts();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  static \u0275fac = function ProductPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProductPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductPage, selectors: [["app-product-page"]], decls: 64, vars: 12, consts: [["minBox", ""], ["maxBox", ""], [1, "products-page", "container", "py-4", "py-lg-5"], [1, "products-heading"], [1, "heading-content"], [1, "eyebrow"], [1, "results-copy"], [1, "result-count"], [1, "filter-panel"], [1, "filter-panel-heading"], [1, "filter-title"], [1, "bi", "bi-sliders"], [1, "filters-bar"], [1, "filter-control", "category-control"], [1, "filter-label"], [3, "change"], ["value", "", 3, "selected"], [1, "price-filter"], [1, "filter-control"], [1, "price-input-wrapper"], ["type", "number", "min", "0", "placeholder", "0", 3, "keyup.enter", "value"], ["type", "number", "min", "0", "placeholder", "Any", 3, "keyup.enter", "value"], ["type", "button", 1, "apply-price", 3, "click"], [1, "filter-control", "sort-control"], ["value", "newest", 3, "selected"], ["value", "price_asc", 3, "selected"], ["value", "price_desc", 3, "selected"], ["type", "button", 1, "clear-filters"], [1, "filter-error"], [1, "products-content"], ["role", "status", "aria-label", "Loading products", "aria-busy", "true", 1, "product-grid", "skeleton-grid"], [1, "products-message", "error-message"], [1, "no-results"], [3, "value", "selected"], ["type", "button", 1, "clear-filters", 3, "click"], [1, "bi", "bi-arrow-counterclockwise"], [1, "bi", "bi-exclamation-circle"], ["aria-hidden", "true", 1, "skeleton-card"], [1, "skeleton-media"], [1, "skeleton-content"], [1, "skeleton-line", "skeleton-line--title"], [1, "skeleton-line", "skeleton-line--price"], [1, "skeleton-line", "skeleton-line--copy"], [1, "skeleton-line", "skeleton-line--button"], [1, "products-toolbar"], [1, "product-grid"], [3, "product"], ["aria-label", "Product pagination", 1, "pagination-bar"], [3, "click", "disabled"], [1, "bi", "bi-chevron-left"], [1, "page-indicator"], [1, "current-page"], [1, "page-divider"], [1, "bi", "bi-chevron-right"], [1, "empty-search-icon"], [1, "bi", "bi-search"], ["type", "button", 1, "clear-results", 3, "click"]], template: function ProductPage_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "main", 2)(1, "div", 3)(2, "div", 4)(3, "p", 5);
      \u0275\u0275text(4, "SCOTT. STORE / COLLECTION");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h1");
      \u0275\u0275text(6);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(7, ProductPage_Conditional_7_Template, 4, 1, "p", 6)(8, ProductPage_Conditional_8_Template, 2, 0, "p", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "div", 7)(10, "span");
      \u0275\u0275text(11);
      \u0275\u0275elementEnd();
      \u0275\u0275text(12, " products ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(13, "section", 8)(14, "div", 9)(15, "div", 10);
      \u0275\u0275element(16, "i", 11);
      \u0275\u0275elementStart(17, "span");
      \u0275\u0275text(18, "Filters & sorting");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(19, "div", 12)(20, "label", 13)(21, "span", 14);
      \u0275\u0275text(22, "Category");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "select", 15);
      \u0275\u0275listener("change", function ProductPage_Template_select_change_23_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onCategoryChange($event));
      });
      \u0275\u0275elementStart(24, "option", 16);
      \u0275\u0275text(25, " All categories ");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(26, ProductPage_For_27_Template, 4, 4, null, null, _forTrack03);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(28, "div", 17)(29, "label", 18)(30, "span", 14);
      \u0275\u0275text(31, "Min price");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "div", 19)(33, "span");
      \u0275\u0275text(34, "$");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "input", 20, 0);
      \u0275\u0275listener("keyup.enter", function ProductPage_Template_input_keyup_enter_35_listener() {
        \u0275\u0275restoreView(_r1);
        const minBox_r5 = \u0275\u0275reference(36);
        const maxBox_r6 = \u0275\u0275reference(44);
        return \u0275\u0275resetView(ctx.applyPrice(minBox_r5.value, maxBox_r6.value));
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(37, "label", 18)(38, "span", 14);
      \u0275\u0275text(39, "Max price");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "div", 19)(41, "span");
      \u0275\u0275text(42, "$");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "input", 21, 1);
      \u0275\u0275listener("keyup.enter", function ProductPage_Template_input_keyup_enter_43_listener() {
        \u0275\u0275restoreView(_r1);
        const minBox_r5 = \u0275\u0275reference(36);
        const maxBox_r6 = \u0275\u0275reference(44);
        return \u0275\u0275resetView(ctx.applyPrice(minBox_r5.value, maxBox_r6.value));
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(45, "button", 22);
      \u0275\u0275listener("click", function ProductPage_Template_button_click_45_listener() {
        \u0275\u0275restoreView(_r1);
        const minBox_r5 = \u0275\u0275reference(36);
        const maxBox_r6 = \u0275\u0275reference(44);
        return \u0275\u0275resetView(ctx.applyPrice(minBox_r5.value, maxBox_r6.value));
      });
      \u0275\u0275text(46, " Apply ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(47, "label", 23)(48, "span", 14);
      \u0275\u0275text(49, "Sort by");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(50, "select", 15);
      \u0275\u0275listener("change", function ProductPage_Template_select_change_50_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onSortChange($event));
      });
      \u0275\u0275elementStart(51, "option", 24);
      \u0275\u0275text(52, " Newest ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(53, "option", 25);
      \u0275\u0275text(54, " Price: Low to high ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(55, "option", 26);
      \u0275\u0275text(56, " Price: High to low ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(57, ProductPage_Conditional_57_Template, 3, 0, "button", 27);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(58, ProductPage_Conditional_58_Template, 3, 1, "div", 28);
      \u0275\u0275elementStart(59, "section", 29);
      \u0275\u0275conditionalCreate(60, ProductPage_Conditional_60_Template, 3, 0, "div", 30)(61, ProductPage_Conditional_61_Template, 6, 1, "div", 31)(62, ProductPage_Conditional_62_Template, 10, 2)(63, ProductPage_Conditional_63_Template, 10, 0, "section", 32);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(ctx.searchTerm() ? "Search results" : "Discover products");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.searchTerm() ? 7 : 8);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.total());
      \u0275\u0275advance(13);
      \u0275\u0275property("selected", ctx.selectedCategory() === "");
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.categories());
      \u0275\u0275advance(9);
      \u0275\u0275property("value", ctx.minPrice());
      \u0275\u0275advance(8);
      \u0275\u0275property("value", ctx.maxPrice());
      \u0275\u0275advance(8);
      \u0275\u0275property("selected", ctx.selectedSort() === "newest");
      \u0275\u0275advance(2);
      \u0275\u0275property("selected", ctx.selectedSort() === "price_asc");
      \u0275\u0275advance(2);
      \u0275\u0275property("selected", ctx.selectedSort() === "price_desc");
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.selectedCategory() || ctx.selectedSort() !== "newest" || ctx.minPrice() || ctx.maxPrice() ? 57 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.priceError() ? 58 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.loading() ? 60 : ctx.errorMessage() ? 61 : ctx.products().length ? 62 : 63);
    }
  }, dependencies: [ProductCard], styles: ["\n\n.products-page[_ngcontent-%COMP%] {\n  padding-bottom: 50px;\n  animation: soft-fade 0.6s ease-out both;\n}\n.products-heading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 20px;\n  margin-bottom: 28px;\n  animation: soft-rise 0.65s 0.15s ease-out both;\n}\n.heading-content[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.eyebrow[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n  margin-bottom: 8px;\n}\n.products-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: clamp(1.65rem, 3vw, 2.2rem);\n  font-weight: 700;\n  letter-spacing: -0.04em;\n  margin: 0;\n}\n.results-copy[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.88rem;\n  margin: 8px 0 0;\n}\n.results-copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-weight: 600;\n}\n.result-count[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 30px;\n  color: var(--muted);\n  font-size: 0.78rem;\n  padding: 8px 14px;\n}\n.result-count[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-weight: 700;\n}\n.filter-panel[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 12px;\n  padding: 16px 18px;\n  margin-bottom: 24px;\n}\n.filter-panel-heading[_ngcontent-%COMP%] {\n  margin-bottom: 14px;\n}\n.filter-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--ink);\n  font-size: 0.82rem;\n  font-weight: 650;\n}\n.filter-title[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.9rem;\n}\n.filters-bar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: 14px;\n}\n.filter-control[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n}\n.filter-label[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.66rem;\n  font-weight: 650;\n  letter-spacing: 0.07em;\n  text-transform: uppercase;\n}\n.filters-bar[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  height: 40px;\n  min-width: 165px;\n  padding: 0 32px 0 12px;\n  background-color: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.8rem;\n  cursor: pointer;\n  outline: none;\n  transition: border-color 0.2s ease;\n}\n.filters-bar[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n}\n.category-control[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  min-width: 190px;\n}\n.sort-control[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  min-width: 175px;\n}\n.price-filter[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  gap: 8px;\n}\n.price-filter[_ngcontent-%COMP%]   .filter-control[_ngcontent-%COMP%] {\n  gap: 6px;\n}\n.price-input-wrapper[_ngcontent-%COMP%] {\n  height: 40px;\n  width: 115px;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  padding: 0 10px;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  transition: border-color 0.2s ease;\n}\n.price-input-wrapper[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--accent);\n}\n.price-input-wrapper[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.8rem;\n}\n.price-input-wrapper[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  min-width: 0;\n  height: 100%;\n  background: transparent;\n  border: 0;\n  outline: none;\n  color: var(--ink);\n  font-size: 0.8rem;\n}\n.price-input-wrapper[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::-webkit-inner-spin-button, \n.price-input-wrapper[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::-webkit-outer-spin-button {\n  appearance: none;\n  margin: 0;\n}\n.price-input-wrapper[_ngcontent-%COMP%]   input[type=number][_ngcontent-%COMP%] {\n  appearance: textfield;\n}\n.apply-price[_ngcontent-%COMP%] {\n  height: 40px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0 16px;\n  background: var(--ink);\n  border: 1px solid var(--ink);\n  border-radius: 8px;\n  color: #fff;\n  font-size: 0.78rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.apply-price[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n  border-color: var(--accent);\n}\n.clear-filters[_ngcontent-%COMP%] {\n  height: 40px;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 0 12px;\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--muted);\n  font-size: 0.78rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.clear-filters[_ngcontent-%COMP%]:hover {\n  color: var(--ink);\n  border-color: var(--ink);\n}\n.filter-error[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: #c0392b;\n  font-size: 0.8rem;\n  padding: 10px 12px;\n  margin: -8px 0 20px;\n  background: rgba(192, 57, 43, 0.06);\n  border: 1px solid rgba(192, 57, 43, 0.15);\n  border-radius: 8px;\n}\n.products-toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  margin-bottom: 14px;\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.products-toolbar[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--ink);\n}\n.product-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 20px;\n}\n.pagination-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 18px;\n  margin-top: 38px;\n}\n.pagination-bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  height: 40px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 0 15px;\n  background: var(--ink);\n  border: 1px solid var(--ink);\n  border-radius: 8px;\n  color: #fff;\n  font-size: 0.78rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.pagination-bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent);\n  border-color: var(--accent);\n}\n.pagination-bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  background: var(--surface);\n  border-color: var(--line);\n  color: var(--muted);\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.page-indicator[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  color: var(--muted);\n  font-size: 0.82rem;\n}\n.current-page[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-weight: 700;\n}\n.page-divider[_ngcontent-%COMP%] {\n  opacity: 0.5;\n}\n.products-loading[_ngcontent-%COMP%] {\n  min-height: 250px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 14px;\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.products-loading[_ngcontent-%COMP%]   .spinner-border[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  color: var(--ink);\n}\n.products-message[_ngcontent-%COMP%] {\n  min-height: 250px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n}\n.error-message[_ngcontent-%COMP%]    > i[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  margin-bottom: 12px;\n  color: #c0392b;\n}\n.error-message[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  color: var(--ink);\n}\n.error-message[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.no-results[_ngcontent-%COMP%] {\n  min-height: 320px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  padding: 30px 20px;\n}\n.empty-search-icon[_ngcontent-%COMP%] {\n  width: 64px;\n  height: 64px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 18px;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 50%;\n  color: var(--muted);\n  font-size: 1.35rem;\n}\n.no-results[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.25rem;\n  font-weight: 650;\n  margin-bottom: 8px;\n}\n.no-results[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  max-width: 380px;\n  color: var(--muted);\n  font-size: 0.85rem;\n  line-height: 1.6;\n  margin-bottom: 20px;\n}\n.clear-results[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 10px 16px;\n  background: var(--ink);\n  border: 1px solid var(--ink);\n  border-radius: 8px;\n  color: #fff;\n  font-size: 0.8rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.2s ease;\n}\n.clear-results[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n  border-color: var(--accent);\n}\n@media (max-width: 1199px) {\n  .product-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    gap: 18px;\n  }\n  .filters-bar[_ngcontent-%COMP%] {\n    gap: 12px;\n  }\n  .category-control[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n    min-width: 165px;\n  }\n  .sort-control[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n    min-width: 155px;\n  }\n}\n@media (max-width: 991px) {\n  .product-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    gap: 15px;\n  }\n  .filters-bar[_ngcontent-%COMP%] {\n    align-items: flex-end;\n  }\n  .filter-panel[_ngcontent-%COMP%] {\n    padding: 15px;\n  }\n  .filters-bar[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n    min-width: 145px;\n  }\n  .price-input-wrapper[_ngcontent-%COMP%] {\n    width: 100px;\n  }\n}\n@media (max-width: 767px) {\n  .products-heading[_ngcontent-%COMP%] {\n    align-items: flex-start;\n    margin-bottom: 20px;\n  }\n  .products-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 1.65rem;\n  }\n  .result-count[_ngcontent-%COMP%] {\n    font-size: 0.72rem;\n    padding: 7px 10px;\n  }\n  .filter-panel[_ngcontent-%COMP%] {\n    padding: 14px;\n    margin-bottom: 20px;\n  }\n  .filters-bar[_ngcontent-%COMP%] {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    gap: 12px;\n  }\n  .category-control[_ngcontent-%COMP%], \n   .sort-control[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .filters-bar[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n    width: 100%;\n    min-width: 0;\n  }\n  .price-filter[_ngcontent-%COMP%] {\n    grid-column: 1 / -1;\n    display: grid;\n    grid-template-columns: 1fr 1fr auto;\n    gap: 8px;\n  }\n  .price-filter[_ngcontent-%COMP%]   .filter-control[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .price-input-wrapper[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .apply-price[_ngcontent-%COMP%] {\n    align-self: flex-end;\n    padding: 0 12px;\n  }\n  .clear-filters[_ngcontent-%COMP%] {\n    grid-column: 1 / -1;\n    justify-content: center;\n    width: 100%;\n  }\n  .product-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 12px;\n  }\n  .pagination-bar[_ngcontent-%COMP%] {\n    gap: 10px;\n    margin-top: 28px;\n  }\n  .pagination-bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n    padding: 0 12px;\n  }\n}\n@media (max-width: 380px) {\n  .products-heading[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 12px;\n  }\n  .filters-bar[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .price-filter[_ngcontent-%COMP%] {\n    grid-column: auto;\n    grid-template-columns: 1fr 1fr;\n  }\n  .apply-price[_ngcontent-%COMP%] {\n    grid-column: 1 / -1;\n    width: 100%;\n  }\n  .clear-filters[_ngcontent-%COMP%] {\n    grid-column: auto;\n  }\n  .product-grid[_ngcontent-%COMP%] {\n    gap: 10px;\n  }\n}\n/*# sourceMappingURL=product-page.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProductPage, [{
    type: Component,
    args: [{ selector: "app-product-page", imports: [ProductCard, RouterLink], template: `<main class="products-page container py-4 py-lg-5">\r
\r
  <!-- Page heading -->\r
  <div class="products-heading">\r
    <div class="heading-content">\r
      <p class="eyebrow">SCOTT. STORE / COLLECTION</p>\r
\r
      <h1>{{ searchTerm() ? 'Search results' : 'Discover products' }}</h1>\r
\r
      @if (searchTerm()) {\r
        <p class="results-copy">\r
          Results for <strong>"{{ searchTerm() }}"</strong>\r
        </p>\r
      } @else {\r
        <p class="results-copy">\r
          Discover products selected for your everyday lifestyle.\r
        </p>\r
      }\r
    </div>\r
\r
    <div class="result-count">\r
      <span>{{ total() }}</span> products\r
    </div>\r
  </div>\r
\r
  <!-- Filters -->\r
  <section class="filter-panel">\r
\r
    <div class="filter-panel-heading">\r
      <div class="filter-title">\r
        <i class="bi bi-sliders"></i>\r
        <span>Filters & sorting</span>\r
      </div>\r
    </div>\r
\r
    <div class="filters-bar">\r
\r
      <!-- Category -->\r
      <label class="filter-control category-control">\r
        <span class="filter-label">Category</span>\r
\r
        <select (change)="onCategoryChange($event)">\r
          <option value="" [selected]="selectedCategory() === ''">\r
            All categories\r
          </option>\r
\r
          @for (category of categories(); track category.id) {\r
            <option\r
              [value]="category.slug"\r
              [selected]="selectedCategory() === category.slug"\r
            >\r
              {{ category.name }}\r
            </option>\r
\r
            @for (child of category.children ?? []; track child.id) {\r
              <option\r
                [value]="child.slug"\r
                [selected]="selectedCategory() === child.slug"\r
              >\r
                \u2014 {{ child.name }}\r
              </option>\r
            }\r
          }\r
        </select>\r
      </label>\r
\r
      <!-- Price range -->\r
      <div class="price-filter">\r
        <label class="filter-control">\r
          <span class="filter-label">Min price</span>\r
\r
          <div class="price-input-wrapper">\r
            <span>$</span>\r
            <input\r
              #minBox\r
              type="number"\r
              min="0"\r
              placeholder="0"\r
              [value]="minPrice()"\r
              (keyup.enter)="applyPrice(minBox.value, maxBox.value)"\r
            />\r
          </div>\r
        </label>\r
\r
        <label class="filter-control">\r
          <span class="filter-label">Max price</span>\r
\r
          <div class="price-input-wrapper">\r
            <span>$</span>\r
            <input\r
              #maxBox\r
              type="number"\r
              min="0"\r
              placeholder="Any"\r
              [value]="maxPrice()"\r
              (keyup.enter)="applyPrice(minBox.value, maxBox.value)"\r
            />\r
          </div>\r
        </label>\r
\r
        <button\r
          type="button"\r
          class="apply-price"\r
          (click)="applyPrice(minBox.value, maxBox.value)"\r
        >\r
          Apply\r
        </button>\r
      </div>\r
\r
      <!-- Sort -->\r
      <label class="filter-control sort-control">\r
        <span class="filter-label">Sort by</span>\r
\r
        <select (change)="onSortChange($event)">\r
          <option\r
            value="newest"\r
            [selected]="selectedSort() === 'newest'"\r
          >\r
            Newest\r
          </option>\r
\r
          <option\r
            value="price_asc"\r
            [selected]="selectedSort() === 'price_asc'"\r
          >\r
            Price: Low to high\r
          </option>\r
\r
          <option\r
            value="price_desc"\r
            [selected]="selectedSort() === 'price_desc'"\r
          >\r
            Price: High to low\r
          </option>\r
        </select>\r
      </label>\r
\r
      <!-- Clear -->\r
      @if (\r
        selectedCategory() ||\r
        selectedSort() !== 'newest' ||\r
        minPrice() ||\r
        maxPrice()\r
      ) {\r
        <button\r
          type="button"\r
          class="clear-filters"\r
          (click)="clearFilters()"\r
        >\r
          <i class="bi bi-arrow-counterclockwise"></i>\r
          Reset\r
        </button>\r
      }\r
\r
    </div>\r
  </section>\r
\r
  <!-- Price error -->\r
  @if (priceError()) {\r
    <div class="filter-error">\r
      <i class="bi bi-exclamation-circle"></i>\r
      {{ priceError() }}\r
    </div>\r
  }\r
\r
  <!-- Products -->\r
  <section class="products-content">\r
\r
    @if (loading()) {\r
      <div class="product-grid skeleton-grid" role="status" aria-label="Loading products" aria-busy="true">\r
        @for (card of skeletonCards; track $index) {\r
          <div class="skeleton-card" aria-hidden="true">\r
            <span class="skeleton-media"></span>\r
            <div class="skeleton-content">\r
              <span class="skeleton-line skeleton-line--title"></span>\r
              <span class="skeleton-line skeleton-line--price"></span>\r
              <span class="skeleton-line skeleton-line--copy"></span>\r
              <span class="skeleton-line skeleton-line--button"></span>\r
            </div>\r
          </div>\r
        }\r
      </div>\r
    }\r
    @else if (errorMessage()) {\r
      <div class="products-message error-message">\r
        <i class="bi bi-exclamation-circle"></i>\r
        <h3>Something went wrong</h3>\r
        <p>{{ errorMessage() }}</p>\r
      </div>\r
    }\r
\r
    @else if (products().length) {\r
\r
      <!-- Results toolbar -->\r
      <div class="products-toolbar">\r
        <span>\r
          Showing <strong>{{ products().length }}</strong> products\r
        </span>\r
      </div>\r
\r
      <div class="product-grid">\r
        @for (item of products(); track item.id) {\r
          <app-product-card [product]="item"></app-product-card>\r
        }\r
      </div>\r
\r
      <!-- Pagination -->\r
      @if (lastPage() > 1) {\r
        <nav class="pagination-bar" aria-label="Product pagination">\r
\r
          <button\r
            (click)="goToPage(currentPage() - 1)"\r
            [disabled]="currentPage() === 1"\r
          >\r
            <i class="bi bi-chevron-left"></i>\r
            <span>Previous</span>\r
          </button>\r
\r
          <div class="page-indicator">\r
            <span class="current-page">{{ currentPage() }}</span>\r
            <span class="page-divider">/</span>\r
            <span>{{ lastPage() }}</span>\r
          </div>\r
\r
          <button\r
            (click)="goToPage(currentPage() + 1)"\r
            [disabled]="currentPage() === lastPage()"\r
          >\r
            <span>Next</span>\r
            <i class="bi bi-chevron-right"></i>\r
          </button>\r
\r
        </nav>\r
      }\r
    }\r
\r
    @else {\r
      <!-- Empty state -->\r
      <section class="no-results">\r
        <div class="empty-search-icon">\r
          <i class="bi bi-search"></i>\r
        </div>\r
\r
        <h2>No products found</h2>\r
\r
        <p>\r
          We couldn't find anything matching your search or filters.\r
          Try changing your search or filter criteria.\r
        </p>\r
\r
        <button\r
          type="button"\r
          class="clear-results"\r
          (click)="clearFilters()"\r
        >\r
          <i class="bi bi-arrow-counterclockwise"></i>\r
          Clear filters\r
        </button>\r
      </section>\r
    }\r
\r
  </section>\r
</main>`, styles: ["/* src/app/product-page/product-page.css */\n.products-page {\n  padding-bottom: 50px;\n  animation: soft-fade 0.6s ease-out both;\n}\n.products-heading {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 20px;\n  margin-bottom: 28px;\n  animation: soft-rise 0.65s 0.15s ease-out both;\n}\n.heading-content {\n  min-width: 0;\n}\n.eyebrow {\n  color: var(--muted);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n  margin-bottom: 8px;\n}\n.products-heading h1 {\n  color: var(--ink);\n  font-size: clamp(1.65rem, 3vw, 2.2rem);\n  font-weight: 700;\n  letter-spacing: -0.04em;\n  margin: 0;\n}\n.results-copy {\n  color: var(--muted);\n  font-size: 0.88rem;\n  margin: 8px 0 0;\n}\n.results-copy strong {\n  color: var(--ink);\n  font-weight: 600;\n}\n.result-count {\n  flex-shrink: 0;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 30px;\n  color: var(--muted);\n  font-size: 0.78rem;\n  padding: 8px 14px;\n}\n.result-count span {\n  color: var(--ink);\n  font-weight: 700;\n}\n.filter-panel {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 12px;\n  padding: 16px 18px;\n  margin-bottom: 24px;\n}\n.filter-panel-heading {\n  margin-bottom: 14px;\n}\n.filter-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--ink);\n  font-size: 0.82rem;\n  font-weight: 650;\n}\n.filter-title i {\n  color: var(--muted);\n  font-size: 0.9rem;\n}\n.filters-bar {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: 14px;\n}\n.filter-control {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n}\n.filter-label {\n  color: var(--muted);\n  font-size: 0.66rem;\n  font-weight: 650;\n  letter-spacing: 0.07em;\n  text-transform: uppercase;\n}\n.filters-bar select {\n  height: 40px;\n  min-width: 165px;\n  padding: 0 32px 0 12px;\n  background-color: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.8rem;\n  cursor: pointer;\n  outline: none;\n  transition: border-color 0.2s ease;\n}\n.filters-bar select:focus {\n  border-color: var(--accent);\n}\n.category-control select {\n  min-width: 190px;\n}\n.sort-control select {\n  min-width: 175px;\n}\n.price-filter {\n  display: flex;\n  align-items: flex-end;\n  gap: 8px;\n}\n.price-filter .filter-control {\n  gap: 6px;\n}\n.price-input-wrapper {\n  height: 40px;\n  width: 115px;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  padding: 0 10px;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  transition: border-color 0.2s ease;\n}\n.price-input-wrapper:focus-within {\n  border-color: var(--accent);\n}\n.price-input-wrapper > span {\n  color: var(--muted);\n  font-size: 0.8rem;\n}\n.price-input-wrapper input {\n  width: 100%;\n  min-width: 0;\n  height: 100%;\n  background: transparent;\n  border: 0;\n  outline: none;\n  color: var(--ink);\n  font-size: 0.8rem;\n}\n.price-input-wrapper input::-webkit-inner-spin-button,\n.price-input-wrapper input::-webkit-outer-spin-button {\n  appearance: none;\n  margin: 0;\n}\n.price-input-wrapper input[type=number] {\n  appearance: textfield;\n}\n.apply-price {\n  height: 40px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0 16px;\n  background: var(--ink);\n  border: 1px solid var(--ink);\n  border-radius: 8px;\n  color: #fff;\n  font-size: 0.78rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.apply-price:hover {\n  background: var(--accent);\n  border-color: var(--accent);\n}\n.clear-filters {\n  height: 40px;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 0 12px;\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--muted);\n  font-size: 0.78rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.clear-filters:hover {\n  color: var(--ink);\n  border-color: var(--ink);\n}\n.filter-error {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: #c0392b;\n  font-size: 0.8rem;\n  padding: 10px 12px;\n  margin: -8px 0 20px;\n  background: rgba(192, 57, 43, 0.06);\n  border: 1px solid rgba(192, 57, 43, 0.15);\n  border-radius: 8px;\n}\n.products-toolbar {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  margin-bottom: 14px;\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.products-toolbar strong {\n  color: var(--ink);\n}\n.product-grid {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 20px;\n}\n.pagination-bar {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 18px;\n  margin-top: 38px;\n}\n.pagination-bar button {\n  height: 40px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 0 15px;\n  background: var(--ink);\n  border: 1px solid var(--ink);\n  border-radius: 8px;\n  color: #fff;\n  font-size: 0.78rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.pagination-bar button:hover:not(:disabled) {\n  background: var(--accent);\n  border-color: var(--accent);\n}\n.pagination-bar button:disabled {\n  background: var(--surface);\n  border-color: var(--line);\n  color: var(--muted);\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.page-indicator {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  color: var(--muted);\n  font-size: 0.82rem;\n}\n.current-page {\n  color: var(--ink);\n  font-weight: 700;\n}\n.page-divider {\n  opacity: 0.5;\n}\n.products-loading {\n  min-height: 250px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 14px;\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.products-loading .spinner-border {\n  width: 28px;\n  height: 28px;\n  color: var(--ink);\n}\n.products-message {\n  min-height: 250px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n}\n.error-message > i {\n  font-size: 1.8rem;\n  margin-bottom: 12px;\n  color: #c0392b;\n}\n.error-message h3 {\n  font-size: 1.1rem;\n  color: var(--ink);\n}\n.error-message p {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.no-results {\n  min-height: 320px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  padding: 30px 20px;\n}\n.empty-search-icon {\n  width: 64px;\n  height: 64px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 18px;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 50%;\n  color: var(--muted);\n  font-size: 1.35rem;\n}\n.no-results h2 {\n  color: var(--ink);\n  font-size: 1.25rem;\n  font-weight: 650;\n  margin-bottom: 8px;\n}\n.no-results p {\n  max-width: 380px;\n  color: var(--muted);\n  font-size: 0.85rem;\n  line-height: 1.6;\n  margin-bottom: 20px;\n}\n.clear-results {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 10px 16px;\n  background: var(--ink);\n  border: 1px solid var(--ink);\n  border-radius: 8px;\n  color: #fff;\n  font-size: 0.8rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.2s ease;\n}\n.clear-results:hover {\n  background: var(--accent);\n  border-color: var(--accent);\n}\n@media (max-width: 1199px) {\n  .product-grid {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    gap: 18px;\n  }\n  .filters-bar {\n    gap: 12px;\n  }\n  .category-control select {\n    min-width: 165px;\n  }\n  .sort-control select {\n    min-width: 155px;\n  }\n}\n@media (max-width: 991px) {\n  .product-grid {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    gap: 15px;\n  }\n  .filters-bar {\n    align-items: flex-end;\n  }\n  .filter-panel {\n    padding: 15px;\n  }\n  .filters-bar select {\n    min-width: 145px;\n  }\n  .price-input-wrapper {\n    width: 100px;\n  }\n}\n@media (max-width: 767px) {\n  .products-heading {\n    align-items: flex-start;\n    margin-bottom: 20px;\n  }\n  .products-heading h1 {\n    font-size: 1.65rem;\n  }\n  .result-count {\n    font-size: 0.72rem;\n    padding: 7px 10px;\n  }\n  .filter-panel {\n    padding: 14px;\n    margin-bottom: 20px;\n  }\n  .filters-bar {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    gap: 12px;\n  }\n  .category-control,\n  .sort-control {\n    width: 100%;\n  }\n  .filters-bar select {\n    width: 100%;\n    min-width: 0;\n  }\n  .price-filter {\n    grid-column: 1 / -1;\n    display: grid;\n    grid-template-columns: 1fr 1fr auto;\n    gap: 8px;\n  }\n  .price-filter .filter-control {\n    width: 100%;\n  }\n  .price-input-wrapper {\n    width: 100%;\n  }\n  .apply-price {\n    align-self: flex-end;\n    padding: 0 12px;\n  }\n  .clear-filters {\n    grid-column: 1 / -1;\n    justify-content: center;\n    width: 100%;\n  }\n  .product-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 12px;\n  }\n  .pagination-bar {\n    gap: 10px;\n    margin-top: 28px;\n  }\n  .pagination-bar button {\n    padding: 0 12px;\n  }\n}\n@media (max-width: 380px) {\n  .products-heading {\n    flex-direction: column;\n    gap: 12px;\n  }\n  .filters-bar {\n    grid-template-columns: 1fr;\n  }\n  .price-filter {\n    grid-column: auto;\n    grid-template-columns: 1fr 1fr;\n  }\n  .apply-price {\n    grid-column: 1 / -1;\n    width: 100%;\n  }\n  .clear-filters {\n    grid-column: auto;\n  }\n  .product-grid {\n    gap: 10px;\n  }\n}\n/*# sourceMappingURL=product-page.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductPage, { className: "ProductPage", filePath: "src/app/product-page/product-page.ts", lineNumber: 13 });
})();

// src/app/product-reviews/product-reviews.ts
var import_sweetalert22 = __toESM(require_sweetalert2_all());

// src/app/services/review.service.ts
var ReviewService = class _ReviewService {
  http = inject(HttpClient);
  apiUrl = environment.apiUrl;
  // The approved reviews of a product (public)
  list(slug, page = 1) {
    return this.http.get(`${this.apiUrl}/products/${slug}/reviews`, {
      params: { page }
    });
  }
  // My own review of a product, and whether I have bought it (needs login)
  mine(productId) {
    return this.http.get(`${this.apiUrl}/products/${productId}/my-review`);
  }
  create(productId, input2) {
    return this.http.post(`${this.apiUrl}/products/${productId}/reviews`, input2);
  }
  update(reviewId, input2) {
    return this.http.patch(`${this.apiUrl}/reviews/${reviewId}`, input2);
  }
  remove(reviewId) {
    return this.http.delete(`${this.apiUrl}/reviews/${reviewId}`);
  }
  static \u0275fac = function ReviewService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReviewService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ReviewService, factory: _ReviewService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReviewService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/product-reviews/product-reviews.ts
var _forTrack04 = ($index, $item) => $item.id;
function ProductReviews_Conditional_3_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "span", 12);
    \u0275\u0275text(2);
    \u0275\u0275element(3, "i", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 14);
    \u0275\u0275element(5, "div", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 16);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const stars_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", stars_r1, " ");
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("width", ctx_r1.percent(stars_r1), "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.summary().distribution[stars_r1]);
  }
}
function ProductReviews_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 6)(2, "strong", 7);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "app-star-rating", 8);
    \u0275\u0275elementStart(5, "span", 9);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 10);
    \u0275\u0275repeaterCreate(8, ProductReviews_Conditional_3_For_9_Template, 8, 4, "div", 11, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.summary().average);
    \u0275\u0275advance();
    \u0275\u0275property("rating", ctx_r1.summary().average);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.summary().count, " review(s)");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.barStars);
  }
}
function ProductReviews_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p")(1, "a", 17);
    \u0275\u0275text(2, "Sign in");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " to write a review.");
    \u0275\u0275elementEnd();
  }
}
function ProductReviews_Conditional_6_Conditional_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const myReview_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(myReview_r3.title);
  }
}
function ProductReviews_Conditional_6_Conditional_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const myReview_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(myReview_r3.comment);
  }
}
function ProductReviews_Conditional_6_Conditional_0_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 24)(1, "button", 25);
    \u0275\u0275listener("click", function ProductReviews_Conditional_6_Conditional_0_Conditional_9_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openForm());
    });
    \u0275\u0275text(2, "Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 26);
    \u0275\u0275listener("click", function ProductReviews_Conditional_6_Conditional_0_Conditional_9_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.remove());
    });
    \u0275\u0275text(4, "Delete");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 19);
    \u0275\u0275text(6, " Editing a review sends it back for approval, so it disappears from the list until it is approved again. ");
    \u0275\u0275elementEnd();
  }
}
function ProductReviews_Conditional_6_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "div", 20)(2, "strong");
    \u0275\u0275text(3, "Your review");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 21);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(6, "app-star-rating", 8);
    \u0275\u0275conditionalCreate(7, ProductReviews_Conditional_6_Conditional_0_Conditional_7_Template, 2, 1, "p", 22);
    \u0275\u0275conditionalCreate(8, ProductReviews_Conditional_6_Conditional_0_Conditional_8_Template, 2, 1, "p", 23);
    \u0275\u0275conditionalCreate(9, ProductReviews_Conditional_6_Conditional_0_Conditional_9_Template, 7, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const myReview_r3 = ctx;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275classMap("status-" + myReview_r3.status);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.statusLabel(myReview_r3.status));
    \u0275\u0275advance();
    \u0275\u0275property("rating", myReview_r3.rating);
    \u0275\u0275advance();
    \u0275\u0275conditional(myReview_r3.title ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(myReview_r3.comment ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.formOpen() ? 9 : -1);
  }
}
function ProductReviews_Conditional_6_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 28);
    \u0275\u0275listener("click", function ProductReviews_Conditional_6_Conditional_1_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openForm());
    });
    \u0275\u0275text(1, "Write a review");
    \u0275\u0275elementEnd();
  }
}
function ProductReviews_Conditional_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ProductReviews_Conditional_6_Conditional_1_Conditional_0_Template, 2, 0, "button", 27);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(!ctx_r1.formOpen() ? 0 : -1);
  }
}
function ProductReviews_Conditional_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 19);
    \u0275\u0275text(1, "Only customers who received this product can review it.");
    \u0275\u0275elementEnd();
  }
}
function ProductReviews_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ProductReviews_Conditional_6_Conditional_0_Template, 10, 7, "div", 18)(1, ProductReviews_Conditional_6_Conditional_1_Template, 1, 1)(2, ProductReviews_Conditional_6_Conditional_2_Template, 2, 0, "p", 19);
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_1_0 = ctx_r1.mine()) ? 0 : ctx_r1.hasPurchased() ? 1 : 2, tmp_1_0);
  }
}
function ProductReviews_Conditional_7_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 40);
    \u0275\u0275listener("click", function ProductReviews_Conditional_7_For_6_Template_button_click_0_listener() {
      const stars_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setRating(stars_r8));
    })("mouseenter", function ProductReviews_Conditional_7_For_6_Template_button_mouseenter_0_listener() {
      const stars_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.hoverRating.set(stars_r8));
    })("mouseleave", function ProductReviews_Conditional_7_For_6_Template_button_mouseleave_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.hoverRating.set(0));
    });
    \u0275\u0275element(1, "i", 41);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const stars_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("aria-checked", ctx_r1.formRating() === stars_r8)("aria-label", stars_r8 + (stars_r8 === 1 ? " star" : " stars"));
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-star-fill", stars_r8 <= (ctx_r1.hoverRating() || ctx_r1.formRating()))("bi-star", stars_r8 > (ctx_r1.hoverRating() || ctx_r1.formRating()));
  }
}
function ProductReviews_Conditional_7_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.ratingError());
  }
}
function ProductReviews_Conditional_7_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 34);
    \u0275\u0275text(1, "The title can have at most 100 characters.");
    \u0275\u0275elementEnd();
  }
}
function ProductReviews_Conditional_7_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 34);
    \u0275\u0275text(1, "The review can have at most 2000 characters.");
    \u0275\u0275elementEnd();
  }
}
function ProductReviews_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 29);
    \u0275\u0275listener("ngSubmit", function ProductReviews_Conditional_7_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submit());
    });
    \u0275\u0275elementStart(1, "div", 30)(2, "span", 31);
    \u0275\u0275text(3, "Your rating");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 32);
    \u0275\u0275repeaterCreate(5, ProductReviews_Conditional_7_For_6_Template, 2, 6, "button", 33, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, ProductReviews_Conditional_7_Conditional_7_Template, 2, 1, "p", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "label", 30)(9, "span", 31);
    \u0275\u0275text(10, "Title (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(11, "input", 35);
    \u0275\u0275conditionalCreate(12, ProductReviews_Conditional_7_Conditional_12_Template, 2, 0, "p", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "label", 30)(14, "span", 31);
    \u0275\u0275text(15, "Your review (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "textarea", 36);
    \u0275\u0275conditionalCreate(17, ProductReviews_Conditional_7_Conditional_17_Template, 2, 0, "p", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 37)(19, "button", 38);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "button", 39);
    \u0275\u0275listener("click", function ProductReviews_Conditional_7_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelForm());
    });
    \u0275\u0275text(22, "Cancel");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "p", 19);
    \u0275\u0275text(24, "New and edited reviews appear after the store has approved them.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r1.form);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r1.pickerStars);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.ratingError() ? 7 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r1.form.controls.title.touched && ctx_r1.form.controls.title.invalid ? 12 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r1.form.controls.comment.touched && ctx_r1.form.controls.comment.invalid ? 17 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.saving() ? "Saving..." : "Submit review", " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.saving());
  }
}
function ProductReviews_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1, "Loading reviews...");
    \u0275\u0275elementEnd();
  }
}
function ProductReviews_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.errorMessage());
  }
}
function ProductReviews_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1, "No reviews yet. Be the first to share your opinion.");
    \u0275\u0275elementEnd();
  }
}
function ProductReviews_Conditional_11_For_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const review_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(review_r9.title);
  }
}
function ProductReviews_Conditional_11_For_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const review_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(review_r9.comment);
  }
}
function ProductReviews_Conditional_11_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 43)(1, "div", 45)(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 46);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(7, "app-star-rating", 8);
    \u0275\u0275conditionalCreate(8, ProductReviews_Conditional_11_For_2_Conditional_8_Template, 2, 1, "p", 22);
    \u0275\u0275conditionalCreate(9, ProductReviews_Conditional_11_For_2_Conditional_9_Template, 2, 1, "p", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const review_r9 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(review_r9.reviewer);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(6, 5, review_r9.created_at, "mediumDate"));
    \u0275\u0275advance(2);
    \u0275\u0275property("rating", review_r9.rating);
    \u0275\u0275advance();
    \u0275\u0275conditional(review_r9.title ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(review_r9.comment ? 9 : -1);
  }
}
function ProductReviews_Conditional_11_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "nav", 44)(1, "button", 47);
    \u0275\u0275listener("click", function ProductReviews_Conditional_11_Conditional_3_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goToPage(ctx_r1.currentPage() - 1));
    });
    \u0275\u0275element(2, "i", 48);
    \u0275\u0275text(3, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 47);
    \u0275\u0275listener("click", function ProductReviews_Conditional_11_Conditional_3_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goToPage(ctx_r1.currentPage() + 1));
    });
    \u0275\u0275text(7, " Next ");
    \u0275\u0275element(8, "i", 49);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.currentPage() === 1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("Page ", ctx_r1.currentPage(), " of ", ctx_r1.lastPage());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.currentPage() === ctx_r1.lastPage());
  }
}
function ProductReviews_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275repeaterCreate(1, ProductReviews_Conditional_11_For_2_Template, 10, 8, "article", 43, _forTrack04);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, ProductReviews_Conditional_11_Conditional_3_Template, 9, 4, "nav", 44);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.reviews());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.lastPage() > 1 ? 3 : -1);
  }
}
var STATUS_LABELS = {
  pending: "Waiting for approval",
  approved: "Published",
  hidden: "Hidden by the store"
};
var ProductReviews = class _ProductReviews {
  // The product page passes the product in
  product = input.required(...ngDevMode ? [{ debugName: "product" }] : []);
  reviewService = inject(ReviewService);
  fb = inject(FormBuilder);
  auth = inject(AuthService);
  pickerStars = [1, 2, 3, 4, 5];
  // the stars of the form
  barStars = [5, 4, 3, 2, 1];
  // the bars above the list
  // The list of approved reviews
  reviews = signal([], ...ngDevMode ? [{ debugName: "reviews" }] : []);
  summary = signal({ average: 0, count: 0, distribution: {} }, ...ngDevMode ? [{ debugName: "summary" }] : []);
  currentPage = signal(1, ...ngDevMode ? [{ debugName: "currentPage" }] : []);
  lastPage = signal(1, ...ngDevMode ? [{ debugName: "lastPage" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  // My own review and whether I may write one
  mine = signal(null, ...ngDevMode ? [{ debugName: "mine" }] : []);
  hasPurchased = signal(false, ...ngDevMode ? [{ debugName: "hasPurchased" }] : []);
  // The form
  formOpen = signal(false, ...ngDevMode ? [{ debugName: "formOpen" }] : []);
  saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : []);
  formRating = signal(0, ...ngDevMode ? [{ debugName: "formRating" }] : []);
  hoverRating = signal(0, ...ngDevMode ? [{ debugName: "hoverRating" }] : []);
  ratingError = signal("", ...ngDevMode ? [{ debugName: "ratingError" }] : []);
  form = this.fb.nonNullable.group({
    title: ["", [Validators.maxLength(100)]],
    comment: ["", [Validators.maxLength(2e3)]]
  });
  constructor() {
    effect(() => {
      this.product().slug;
      const user = this.auth.user();
      untracked(() => {
        this.formOpen.set(false);
        this.loadReviews(1);
        this.loadMine(user !== null);
      });
    });
  }
  // ---- Loading ----
  loadReviews(page) {
    this.loading.set(true);
    this.errorMessage.set("");
    this.reviewService.list(this.product().slug, page).pipe(finalize(() => this.loading.set(false))).subscribe({
      next: (response) => {
        this.reviews.set(response.data);
        this.summary.set(response.summary);
        this.currentPage.set(response.meta.current_page);
        this.lastPage.set(response.meta.last_page);
      },
      error: (err) => this.errorMessage.set(apiErrorMessage(err))
    });
  }
  loadMine(signedIn) {
    if (!signedIn) {
      this.mine.set(null);
      this.hasPurchased.set(false);
      return;
    }
    this.reviewService.mine(this.product().id).subscribe({
      next: (response) => {
        this.mine.set(response.data);
        this.hasPurchased.set(response.has_purchased);
      },
      error: () => {
        this.mine.set(null);
        this.hasPurchased.set(false);
      }
    });
  }
  goToPage(page) {
    if (page >= 1 && page <= this.lastPage()) {
      this.loadReviews(page);
    }
  }
  // ---- The form ----
  // Open the form empty, or filled with my review when I edit it
  openForm() {
    const existing = this.mine();
    this.form.reset({
      title: existing?.title ?? "",
      comment: existing?.comment ?? ""
    });
    this.formRating.set(existing?.rating ?? 0);
    this.ratingError.set("");
    this.formOpen.set(true);
  }
  cancelForm() {
    this.formOpen.set(false);
  }
  setRating(stars) {
    this.formRating.set(stars);
    this.ratingError.set("");
  }
  submit() {
    if (this.saving()) {
      return;
    }
    if (this.formRating() === 0) {
      this.ratingError.set("Please choose a star rating.");
      return;
    }
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    const input2 = {
      rating: this.formRating(),
      title: value.title.trim() || null,
      comment: value.comment.trim() || null
    };
    const existing = this.mine();
    const request = existing ? this.reviewService.update(existing.id, input2) : this.reviewService.create(this.product().id, input2);
    this.saving.set(true);
    request.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: (response) => {
        this.mine.set(response.data);
        this.formOpen.set(false);
        showToast("success", response.message);
        this.loadReviews(1);
      },
      error: (err) => showToast("error", apiErrorMessage(err))
    });
  }
  // ---- Deleting my review ----
  remove() {
    const existing = this.mine();
    if (!existing) {
      return;
    }
    import_sweetalert22.default.fire({
      title: "Delete your review?",
      text: "This cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete"
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }
      this.reviewService.remove(existing.id).subscribe({
        next: () => {
          this.mine.set(null);
          showToast("success", "Your review was deleted.");
          this.loadReviews(1);
        },
        error: (err) => showToast("error", apiErrorMessage(err))
      });
    });
  }
  // ---- Showing things ----
  statusLabel(status) {
    return STATUS_LABELS[status];
  }
  // The width of one bar of the 5-to-1 chart, as a percentage
  percent(stars) {
    const summary = this.summary();
    if (summary.count === 0) {
      return 0;
    }
    return Math.round((summary.distribution[stars] ?? 0) / summary.count * 100);
  }
  static \u0275fac = function ProductReviews_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProductReviews)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductReviews, selectors: [["app-product-reviews"]], inputs: { product: [1, "product"] }, decls: 12, vars: 4, consts: [["id", "reviews", 1, "reviews-section"], [1, "summary-box"], [1, "write-box"], [1, "review-form", 3, "formGroup"], [1, "state-text"], [1, "state-text", "error"], [1, "average-box"], [1, "average-number"], [3, "rating"], [1, "average-count"], [1, "bars"], [1, "bar-row"], [1, "bar-label"], [1, "bi", "bi-star-fill"], [1, "bar-track"], [1, "bar-fill"], [1, "bar-number"], ["routerLink", "/login"], [1, "my-review"], [1, "hint"], [1, "my-review-head"], [1, "status-badge"], [1, "review-title"], [1, "review-comment"], [1, "my-review-actions"], ["type", "button", 1, "small-button", 3, "click"], ["type", "button", 1, "small-button", "danger", 3, "click"], ["type", "button", 1, "write-button"], ["type", "button", 1, "write-button", 3, "click"], [1, "review-form", 3, "ngSubmit", "formGroup"], [1, "field"], [1, "field-label"], ["role", "radiogroup", "aria-label", "Your rating", 1, "star-picker"], ["type", "button", "role", "radio"], [1, "field-error"], ["type", "text", "formControlName", "title", "maxlength", "100", "placeholder", "Sum it up in a few words"], ["formControlName", "comment", "rows", "4", "maxlength", "2000", "placeholder", "What did you like or dislike?"], [1, "form-actions"], ["type", "submit", 1, "write-button", 3, "disabled"], ["type", "button", 1, "small-button", 3, "click", "disabled"], ["type", "button", "role", "radio", 3, "click", "mouseenter", "mouseleave"], [1, "bi"], [1, "review-list"], [1, "review-item"], [1, "pagination-bar"], [1, "review-head"], [1, "review-date"], ["type", "button", 3, "click", "disabled"], [1, "bi", "bi-arrow-left"], [1, "bi", "bi-arrow-right"]], template: function ProductReviews_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "h2");
      \u0275\u0275text(2, "Customer reviews");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(3, ProductReviews_Conditional_3_Template, 10, 3, "div", 1);
      \u0275\u0275elementStart(4, "div", 2);
      \u0275\u0275conditionalCreate(5, ProductReviews_Conditional_5_Template, 4, 0, "p")(6, ProductReviews_Conditional_6_Template, 3, 1);
      \u0275\u0275conditionalCreate(7, ProductReviews_Conditional_7_Template, 25, 7, "form", 3);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(8, ProductReviews_Conditional_8_Template, 2, 0, "p", 4)(9, ProductReviews_Conditional_9_Template, 2, 1, "p", 5)(10, ProductReviews_Conditional_10_Template, 2, 0, "p", 4)(11, ProductReviews_Conditional_11_Template, 4, 1);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.summary().count > 0 ? 3 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(!ctx.auth.isLoggedIn() ? 5 : 6);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.formOpen() ? 7 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading() ? 8 : ctx.errorMessage() ? 9 : ctx.reviews().length === 0 ? 10 : 11);
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, MaxLengthValidator, FormGroupDirective, FormControlName, RouterLink, StarRating, DatePipe], styles: ["\n\n.reviews-section[_ngcontent-%COMP%] {\n  margin-top: 3rem;\n}\n.reviews-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  margin-bottom: 1.2rem;\n}\n.summary-box[_ngcontent-%COMP%] {\n  align-items: center;\n  background: white;\n  border: 1px solid #e5e7eb;\n  border-radius: 14px;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 2rem;\n  margin-bottom: 1.2rem;\n  padding: 1.2rem 1.5rem;\n}\n.average-box[_ngcontent-%COMP%] {\n  text-align: center;\n}\n.average-number[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 2.6rem;\n  line-height: 1;\n}\n.average-count[_ngcontent-%COMP%] {\n  color: #6b7280;\n  font-size: 0.8rem;\n}\n.bars[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 220px;\n}\n.bar-row[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  font-size: 0.8rem;\n  gap: 0.6rem;\n  margin-bottom: 0.3rem;\n}\n.bar-label[_ngcontent-%COMP%] {\n  color: #6b7280;\n  width: 2.6rem;\n}\n.bar-label[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #f59e0b;\n  font-size: 0.7rem;\n}\n.bar-track[_ngcontent-%COMP%] {\n  background: #f3f4f6;\n  border-radius: 999px;\n  flex: 1;\n  height: 8px;\n  overflow: hidden;\n}\n.bar-fill[_ngcontent-%COMP%] {\n  background: #f59e0b;\n  height: 100%;\n}\n.bar-number[_ngcontent-%COMP%] {\n  color: #6b7280;\n  text-align: right;\n  width: 1.8rem;\n}\n.write-box[_ngcontent-%COMP%] {\n  margin-bottom: 1.5rem;\n}\n.write-button[_ngcontent-%COMP%] {\n  background: #111827;\n  border: 0;\n  border-radius: 10px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.9rem;\n  font-weight: 700;\n  padding: 0.7rem 1.3rem;\n}\n.write-button[_ngcontent-%COMP%]:disabled {\n  cursor: wait;\n  opacity: 0.6;\n}\n.small-button[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid #d1d5db;\n  border-radius: 8px;\n  color: #374151;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.45rem 0.9rem;\n}\n.small-button.danger[_ngcontent-%COMP%] {\n  border-color: #fca5a5;\n  color: #b91c1c;\n}\n.hint[_ngcontent-%COMP%] {\n  color: #6b7280;\n  font-size: 0.8rem;\n  margin: 0.6rem 0 0;\n}\n.my-review[_ngcontent-%COMP%] {\n  background: #f9fafb;\n  border: 1px solid #e5e7eb;\n  border-radius: 14px;\n  padding: 1rem 1.2rem;\n}\n.my-review-head[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  gap: 0.8rem;\n  margin-bottom: 0.4rem;\n}\n.my-review-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.6rem;\n  margin-top: 0.8rem;\n}\n.status-badge[_ngcontent-%COMP%] {\n  border-radius: 999px;\n  font-size: 0.68rem;\n  font-weight: 700;\n  padding: 0.2rem 0.65rem;\n  text-transform: uppercase;\n}\n.status-pending[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #92400e;\n}\n.status-approved[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #166534;\n}\n.status-hidden[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n.review-form[_ngcontent-%COMP%] {\n  background: white;\n  border: 1px solid #e5e7eb;\n  border-radius: 14px;\n  margin-top: 1rem;\n  padding: 1.2rem;\n}\n.field[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 1rem;\n}\n.field-label[_ngcontent-%COMP%] {\n  color: #374151;\n  display: block;\n  font-size: 0.78rem;\n  font-weight: 700;\n  margin-bottom: 0.35rem;\n}\n.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  border: 1px solid #d1d5db;\n  border-radius: 8px;\n  font-size: 0.9rem;\n  padding: 0.6rem 0.75rem;\n  width: 100%;\n}\n.field-error[_ngcontent-%COMP%] {\n  color: #c0392b;\n  font-size: 0.78rem;\n  margin: 0.3rem 0 0;\n}\n.star-picker[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.2rem;\n}\n.star-picker[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  color: #f59e0b;\n  cursor: pointer;\n  font-size: 1.6rem;\n  padding: 0 0.1rem;\n}\n.form-actions[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  gap: 0.8rem;\n}\n.state-text[_ngcontent-%COMP%] {\n  color: #6b7280;\n  padding: 1.5rem 0;\n  text-align: center;\n}\n.state-text.error[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.review-item[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #e5e7eb;\n  padding: 1rem 0;\n}\n.review-head[_ngcontent-%COMP%] {\n  align-items: baseline;\n  display: flex;\n  gap: 0.8rem;\n  margin-bottom: 0.2rem;\n}\n.review-date[_ngcontent-%COMP%] {\n  color: #9ca3af;\n  font-size: 0.78rem;\n}\n.review-title[_ngcontent-%COMP%] {\n  font-weight: 700;\n  margin: 0.2rem 0;\n}\n.review-comment[_ngcontent-%COMP%] {\n  color: #374151;\n  margin: 0;\n  white-space: pre-line;\n}\n.pagination-bar[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-top: 1.5rem;\n}\n.pagination-bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: #111827;\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 1rem;\n}\n.pagination-bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  background: #9ca3af;\n  cursor: not-allowed;\n}\n/*# sourceMappingURL=product-reviews.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProductReviews, [{
    type: Component,
    args: [{ selector: "app-product-reviews", imports: [DatePipe, ReactiveFormsModule, RouterLink, StarRating], template: `<section class="reviews-section" id="reviews">\r
  <h2>Customer reviews</h2>\r
\r
  <!-- Average and the 5-to-1 star bars -->\r
  @if (summary().count > 0) {\r
    <div class="summary-box">\r
      <div class="average-box">\r
        <strong class="average-number">{{ summary().average }}</strong>\r
        <app-star-rating [rating]="summary().average" />\r
        <span class="average-count">{{ summary().count }} review(s)</span>\r
      </div>\r
\r
      <div class="bars">\r
        @for (stars of barStars; track stars) {\r
          <div class="bar-row">\r
            <span class="bar-label">{{ stars }} <i class="bi bi-star-fill"></i></span>\r
            <div class="bar-track"><div class="bar-fill" [style.width.%]="percent(stars)"></div></div>\r
            <span class="bar-number">{{ summary().distribution[stars]}}</span>\r
          </div>\r
        }\r
      </div>\r
    </div>\r
  }\r
\r
    <!-- Who may write a review -->\r
  <div class="write-box">\r
    @if (!auth.isLoggedIn()) {\r
      <p><a routerLink="/login">Sign in</a> to write a review.</p>\r
    } @else {\r
      @if (mine(); as myReview) {\r
        <div class="my-review">\r
          <div class="my-review-head">\r
            <strong>Your review</strong>\r
            <span class="status-badge" [class]="'status-' + myReview.status">{{ statusLabel(myReview.status) }}</span>\r
          </div>\r
          <app-star-rating [rating]="myReview.rating" />\r
          @if (myReview.title) {\r
            <p class="review-title">{{ myReview.title }}</p>\r
          }\r
          @if (myReview.comment) {\r
            <p class="review-comment">{{ myReview.comment }}</p>\r
          }\r
          @if (!formOpen()) {\r
            <div class="my-review-actions">\r
              <button type="button" class="small-button" (click)="openForm()">Edit</button>\r
              <button type="button" class="small-button danger" (click)="remove()">Delete</button>\r
            </div>\r
            <p class="hint">\r
              Editing a review sends it back for approval, so it disappears from the list until it is approved again.\r
            </p>\r
          }\r
        </div>\r
      } @else if (hasPurchased()) {\r
        @if (!formOpen()) {\r
          <button type="button" class="write-button" (click)="openForm()">Write a review</button>\r
        }\r
      } @else {\r
        <p class="hint">Only customers who received this product can review it.</p>\r
      }\r
    }\r
\r
    <!-- The form (new review or edit) -->\r
    @if (formOpen()) {\r
      <form class="review-form" [formGroup]="form" (ngSubmit)="submit()">\r
        <div class="field">\r
          <span class="field-label">Your rating</span>\r
          <div class="star-picker" role="radiogroup" aria-label="Your rating">\r
            @for (stars of pickerStars; track stars) {\r
              <button\r
                type="button"\r
                role="radio"\r
                [attr.aria-checked]="formRating() === stars"\r
                [attr.aria-label]="stars + (stars === 1 ? ' star' : ' stars')"\r
                (click)="setRating(stars)"\r
                (mouseenter)="hoverRating.set(stars)"\r
                (mouseleave)="hoverRating.set(0)"\r
              >\r
                <i\r
                  class="bi"\r
                  [class.bi-star-fill]="stars <= (hoverRating() || formRating())"\r
                  [class.bi-star]="stars > (hoverRating() || formRating())"\r
                ></i>\r
              </button>\r
            }\r
          </div>\r
          @if (ratingError()) {\r
            <p class="field-error">{{ ratingError() }}</p>\r
          }\r
        </div>\r
\r
        <label class="field">\r
          <span class="field-label">Title (optional)</span>\r
          <input type="text" formControlName="title" maxlength="100" placeholder="Sum it up in a few words" />\r
          @if (form.controls.title.touched && form.controls.title.invalid) {\r
            <p class="field-error">The title can have at most 100 characters.</p>\r
          }\r
        </label>\r
\r
        <label class="field">\r
          <span class="field-label">Your review (optional)</span>\r
          <textarea\r
            formControlName="comment"\r
            rows="4"\r
            maxlength="2000"\r
            placeholder="What did you like or dislike?"\r
          ></textarea>\r
          @if (form.controls.comment.touched && form.controls.comment.invalid) {\r
            <p class="field-error">The review can have at most 2000 characters.</p>\r
          }\r
        </label>\r
\r
        <div class="form-actions">\r
          <button type="submit" class="write-button" [disabled]="saving()">\r
            {{ saving() ? 'Saving...' : 'Submit review' }}\r
          </button>\r
          <button type="button" class="small-button" (click)="cancelForm()" [disabled]="saving()">Cancel</button>\r
        </div>\r
        <p class="hint">New and edited reviews appear after the store has approved them.</p>\r
      </form>\r
    }\r
  </div>\r
\r
  <!-- The list -->\r
  @if (loading()) {\r
    <p class="state-text">Loading reviews...</p>\r
  } @else if (errorMessage()) {\r
    <p class="state-text error">{{ errorMessage() }}</p>\r
  } @else if (reviews().length === 0) {\r
    <p class="state-text">No reviews yet. Be the first to share your opinion.</p>\r
  } @else {\r
    <div class="review-list">\r
      @for (review of reviews(); track review.id) {\r
        <article class="review-item">\r
          <div class="review-head">\r
            <strong>{{ review.reviewer }}</strong>\r
            <span class="review-date">{{ review.created_at | date: 'mediumDate' }}</span>\r
          </div>\r
          <app-star-rating [rating]="review.rating" />\r
          @if (review.title) {\r
            <p class="review-title">{{ review.title }}</p>\r
          }\r
          @if (review.comment) {\r
            <p class="review-comment">{{ review.comment }}</p>\r
          }\r
        </article>\r
      }\r
    </div>\r
\r
    @if (lastPage() > 1) {\r
      <nav class="pagination-bar">\r
        <button type="button" (click)="goToPage(currentPage() - 1)" [disabled]="currentPage() === 1">\r
          <i class="bi bi-arrow-left"></i> Previous\r
        </button>\r
        <span>Page {{ currentPage() }} of {{ lastPage() }}</span>\r
        <button type="button" (click)="goToPage(currentPage() + 1)" [disabled]="currentPage() === lastPage()">\r
          Next <i class="bi bi-arrow-right"></i>\r
        </button>\r
      </nav>\r
    }\r
  }\r
</section>`, styles: ["/* src/app/product-reviews/product-reviews.css */\n.reviews-section {\n  margin-top: 3rem;\n}\n.reviews-section h2 {\n  font-size: 1.4rem;\n  margin-bottom: 1.2rem;\n}\n.summary-box {\n  align-items: center;\n  background: white;\n  border: 1px solid #e5e7eb;\n  border-radius: 14px;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 2rem;\n  margin-bottom: 1.2rem;\n  padding: 1.2rem 1.5rem;\n}\n.average-box {\n  text-align: center;\n}\n.average-number {\n  display: block;\n  font-size: 2.6rem;\n  line-height: 1;\n}\n.average-count {\n  color: #6b7280;\n  font-size: 0.8rem;\n}\n.bars {\n  flex: 1;\n  min-width: 220px;\n}\n.bar-row {\n  align-items: center;\n  display: flex;\n  font-size: 0.8rem;\n  gap: 0.6rem;\n  margin-bottom: 0.3rem;\n}\n.bar-label {\n  color: #6b7280;\n  width: 2.6rem;\n}\n.bar-label i {\n  color: #f59e0b;\n  font-size: 0.7rem;\n}\n.bar-track {\n  background: #f3f4f6;\n  border-radius: 999px;\n  flex: 1;\n  height: 8px;\n  overflow: hidden;\n}\n.bar-fill {\n  background: #f59e0b;\n  height: 100%;\n}\n.bar-number {\n  color: #6b7280;\n  text-align: right;\n  width: 1.8rem;\n}\n.write-box {\n  margin-bottom: 1.5rem;\n}\n.write-button {\n  background: #111827;\n  border: 0;\n  border-radius: 10px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.9rem;\n  font-weight: 700;\n  padding: 0.7rem 1.3rem;\n}\n.write-button:disabled {\n  cursor: wait;\n  opacity: 0.6;\n}\n.small-button {\n  background: transparent;\n  border: 1px solid #d1d5db;\n  border-radius: 8px;\n  color: #374151;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.45rem 0.9rem;\n}\n.small-button.danger {\n  border-color: #fca5a5;\n  color: #b91c1c;\n}\n.hint {\n  color: #6b7280;\n  font-size: 0.8rem;\n  margin: 0.6rem 0 0;\n}\n.my-review {\n  background: #f9fafb;\n  border: 1px solid #e5e7eb;\n  border-radius: 14px;\n  padding: 1rem 1.2rem;\n}\n.my-review-head {\n  align-items: center;\n  display: flex;\n  gap: 0.8rem;\n  margin-bottom: 0.4rem;\n}\n.my-review-actions {\n  display: flex;\n  gap: 0.6rem;\n  margin-top: 0.8rem;\n}\n.status-badge {\n  border-radius: 999px;\n  font-size: 0.68rem;\n  font-weight: 700;\n  padding: 0.2rem 0.65rem;\n  text-transform: uppercase;\n}\n.status-pending {\n  background: #fef3c7;\n  color: #92400e;\n}\n.status-approved {\n  background: #dcfce7;\n  color: #166534;\n}\n.status-hidden {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n.review-form {\n  background: white;\n  border: 1px solid #e5e7eb;\n  border-radius: 14px;\n  margin-top: 1rem;\n  padding: 1.2rem;\n}\n.field {\n  display: block;\n  margin-bottom: 1rem;\n}\n.field-label {\n  color: #374151;\n  display: block;\n  font-size: 0.78rem;\n  font-weight: 700;\n  margin-bottom: 0.35rem;\n}\n.field input,\n.field textarea {\n  border: 1px solid #d1d5db;\n  border-radius: 8px;\n  font-size: 0.9rem;\n  padding: 0.6rem 0.75rem;\n  width: 100%;\n}\n.field-error {\n  color: #c0392b;\n  font-size: 0.78rem;\n  margin: 0.3rem 0 0;\n}\n.star-picker {\n  display: flex;\n  gap: 0.2rem;\n}\n.star-picker button {\n  background: none;\n  border: 0;\n  color: #f59e0b;\n  cursor: pointer;\n  font-size: 1.6rem;\n  padding: 0 0.1rem;\n}\n.form-actions {\n  align-items: center;\n  display: flex;\n  gap: 0.8rem;\n}\n.state-text {\n  color: #6b7280;\n  padding: 1.5rem 0;\n  text-align: center;\n}\n.state-text.error {\n  color: #c0392b;\n}\n.review-item {\n  border-bottom: 1px solid #e5e7eb;\n  padding: 1rem 0;\n}\n.review-head {\n  align-items: baseline;\n  display: flex;\n  gap: 0.8rem;\n  margin-bottom: 0.2rem;\n}\n.review-date {\n  color: #9ca3af;\n  font-size: 0.78rem;\n}\n.review-title {\n  font-weight: 700;\n  margin: 0.2rem 0;\n}\n.review-comment {\n  color: #374151;\n  margin: 0;\n  white-space: pre-line;\n}\n.pagination-bar {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-top: 1.5rem;\n}\n.pagination-bar button {\n  background: #111827;\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.6rem 1rem;\n}\n.pagination-bar button:disabled {\n  background: #9ca3af;\n  cursor: not-allowed;\n}\n/*# sourceMappingURL=product-reviews.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductReviews, { className: "ProductReviews", filePath: "src/app/product-reviews/product-reviews.ts", lineNumber: 40 });
})();

// src/app/product-detail/product-detail.ts
var _forTrack05 = ($index, $item) => $item.url;
var _forTrack12 = ($index, $item) => $item.id;
function ProductDetail_Conditional_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r2.category.name);
  }
}
function ProductDetail_Conditional_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 9);
    \u0275\u0275text(1, "On sale");
    \u0275\u0275elementEnd();
  }
}
function ProductDetail_Conditional_0_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275listener("mousemove", function ProductDetail_Conditional_0_Conditional_9_Template_div_mousemove_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.onMouseMove($event));
    })("mouseleave", function ProductDetail_Conditional_0_Conditional_9_Template_div_mouseleave_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.zooming.set(false));
    })("click", function ProductDetail_Conditional_0_Conditional_9_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.openLightbox());
    });
    \u0275\u0275element(1, "img", 36);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const image_r5 = ctx;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275styleProp("transform-origin", ctx_r3.zoomOrigin());
    \u0275\u0275classProp("zoomed", ctx_r3.zooming());
    \u0275\u0275property("src", image_r5.url, \u0275\u0275sanitizeUrl)("alt", image_r5.alt);
  }
}
function ProductDetail_Conditional_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275text(1, "No image yet");
    \u0275\u0275elementEnd();
  }
}
function ProductDetail_Conditional_0_Conditional_12_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 38);
    \u0275\u0275listener("click", function ProductDetail_Conditional_0_Conditional_12_For_2_Template_button_click_0_listener() {
      const \u0275$index_37_r7 = \u0275\u0275restoreView(_r6).$index;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.selectImage(\u0275$index_37_r7));
    });
    \u0275\u0275element(1, "img", 39);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const image_r8 = ctx.$implicit;
    const \u0275$index_37_r7 = ctx.$index;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("active", \u0275$index_37_r7 === ctx_r3.selectedIndex());
    \u0275\u0275attribute("aria-label", "Show picture " + (\u0275$index_37_r7 + 1));
    \u0275\u0275advance();
    \u0275\u0275property("src", image_r8.url, \u0275\u0275sanitizeUrl)("alt", image_r8.alt);
  }
}
function ProductDetail_Conditional_0_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275repeaterCreate(1, ProductDetail_Conditional_0_Conditional_12_For_2_Template, 2, 5, "button", 37, _forTrack05);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.gallery());
  }
}
function ProductDetail_Conditional_0_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 16);
    \u0275\u0275element(1, "app-star-rating", 40);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("rating", item_r2.rating_average ?? 0)("count", item_r2.reviews_count ?? 0);
  }
}
function ProductDetail_Conditional_0_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1, "No reviews yet");
    \u0275\u0275elementEnd();
  }
}
function ProductDetail_Conditional_0_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 20);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currency");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, ctx_r3.shownOldPrice()));
  }
}
function ProductDetail_Conditional_0_Conditional_30_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " : ");
    \u0275\u0275elementStart(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r9 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.chosenLabel(group_r9));
  }
}
function ProductDetail_Conditional_0_Conditional_30_For_2_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 45);
    \u0275\u0275listener("click", function ProductDetail_Conditional_0_Conditional_30_For_2_For_6_Template_button_click_0_listener() {
      const value_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const group_r9 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.chooseOption(group_r9.id, value_r11.id));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const value_r11 = ctx.$implicit;
    const group_r9 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("active", ctx_r3.selectedOptions()[group_r9.id] === value_r11.id)("sold-out", ctx_r3.isSoldOut(group_r9.id, value_r11.id));
    \u0275\u0275attribute("aria-pressed", ctx_r3.selectedOptions()[group_r9.id] === value_r11.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", value_r11.value, " ");
  }
}
function ProductDetail_Conditional_0_Conditional_30_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41)(1, "p", 42);
    \u0275\u0275text(2);
    \u0275\u0275conditionalCreate(3, ProductDetail_Conditional_0_Conditional_30_For_2_Conditional_3_Template, 3, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 43);
    \u0275\u0275repeaterCreate(5, ProductDetail_Conditional_0_Conditional_30_For_2_For_6_Template, 2, 6, "button", 44, _forTrack12);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const group_r9 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", group_r9.name, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.chosenLabel(group_r9) ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(group_r9.values);
  }
}
function ProductDetail_Conditional_0_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275repeaterCreate(1, ProductDetail_Conditional_0_Conditional_30_For_2_Template, 7, 2, "div", 41, _forTrack12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.optionGroups());
  }
}
function ProductDetail_Conditional_0_Case_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1, "In stock");
    \u0275\u0275elementEnd();
    \u0275\u0275element(2, "br");
    \u0275\u0275text(3, "Packed with care from Phnom Penh ");
  }
}
function ProductDetail_Conditional_0_Case_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1, "Only a few left");
    \u0275\u0275elementEnd();
    \u0275\u0275element(2, "br");
    \u0275\u0275text(3, "Order soon before it sells out ");
  }
}
function ProductDetail_Conditional_0_Case_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1, "Out of stock");
    \u0275\u0275elementEnd();
    \u0275\u0275element(2, "br");
    \u0275\u0275text(3, "This item is not available right now ");
  }
}
function ProductDetail_Conditional_0_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275text(1, "Choose your options");
    \u0275\u0275elementEnd();
  }
}
function ProductDetail_Conditional_0_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275text(1, "Out of stock");
    \u0275\u0275elementEnd();
  }
}
function ProductDetail_Conditional_0_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 46);
    \u0275\u0275listener("click", function ProductDetail_Conditional_0_Conditional_39_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.addProductToCart());
    });
    \u0275\u0275text(1, " Add to cart ");
    \u0275\u0275element(2, "i", 47);
    \u0275\u0275elementEnd();
  }
}
function ProductDetail_Conditional_0_Conditional_47_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-product-card", 32);
  }
  if (rf & 2) {
    const relatedItem_r13 = ctx.$implicit;
    \u0275\u0275property("product", relatedItem_r13);
  }
}
function ProductDetail_Conditional_0_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 33)(1, "h2");
    \u0275\u0275text(2, "You may also like");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 48);
    \u0275\u0275repeaterCreate(4, ProductDetail_Conditional_0_Conditional_47_For_5_Template, 1, 1, "app-product-card", 32, _forTrack12);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r3.related());
  }
}
function ProductDetail_Conditional_0_Conditional_48_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 53);
    \u0275\u0275listener("click", function ProductDetail_Conditional_0_Conditional_48_Conditional_3_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r3 = \u0275\u0275nextContext(3);
      ctx_r3.step(-1);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275element(1, "i", 54);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 55);
    \u0275\u0275listener("click", function ProductDetail_Conditional_0_Conditional_48_Conditional_3_Template_button_click_2_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r3 = \u0275\u0275nextContext(3);
      ctx_r3.step(1);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275element(3, "i", 56);
    \u0275\u0275elementEnd();
  }
}
function ProductDetail_Conditional_0_Conditional_48_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 57);
    \u0275\u0275listener("click", function ProductDetail_Conditional_0_Conditional_48_Conditional_4_Template_img_click_0_listener($event) {
      \u0275\u0275restoreView(_r16);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const image_r17 = ctx;
    \u0275\u0275property("src", image_r17.url, \u0275\u0275sanitizeUrl)("alt", image_r17.alt);
  }
}
function ProductDetail_Conditional_0_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275listener("click", function ProductDetail_Conditional_0_Conditional_48_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.closeLightbox());
    });
    \u0275\u0275elementStart(1, "button", 50);
    \u0275\u0275listener("click", function ProductDetail_Conditional_0_Conditional_48_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.closeLightbox());
    });
    \u0275\u0275element(2, "i", 51);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, ProductDetail_Conditional_0_Conditional_48_Conditional_3_Template, 4, 0);
    \u0275\u0275conditionalCreate(4, ProductDetail_Conditional_0_Conditional_48_Conditional_4_Template, 1, 2, "img", 52);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r3.gallery().length > 1 ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_4_0 = ctx_r3.currentImage()) ? 4 : -1, tmp_4_0);
  }
}
function ProductDetail_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "main", 0)(1, "a", 3);
    \u0275\u0275element(2, "i", 4);
    \u0275\u0275text(3, " Back to products ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "section", 5)(5, "div", 6)(6, "div", 7);
    \u0275\u0275conditionalCreate(7, ProductDetail_Conditional_0_Conditional_7_Template, 2, 1, "span", 8);
    \u0275\u0275conditionalCreate(8, ProductDetail_Conditional_0_Conditional_8_Template, 2, 0, "span", 9);
    \u0275\u0275conditionalCreate(9, ProductDetail_Conditional_0_Conditional_9_Template, 2, 6, "div", 10)(10, ProductDetail_Conditional_0_Conditional_10_Template, 2, 0, "div", 11);
    \u0275\u0275element(11, "div", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(12, ProductDetail_Conditional_0_Conditional_12_Template, 3, 0, "div", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 14)(14, "p", 15);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "h1");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(18, ProductDetail_Conditional_0_Conditional_18_Template, 2, 2, "a", 16)(19, ProductDetail_Conditional_0_Conditional_19_Template, 2, 0, "p", 17);
    \u0275\u0275elementStart(20, "div", 18)(21, "span", 19);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(24, ProductDetail_Conditional_0_Conditional_24_Template, 3, 3, "span", 20);
    \u0275\u0275elementStart(25, "span", 21);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "toKHR");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "p", 22);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(30, ProductDetail_Conditional_0_Conditional_30_Template, 3, 0, "div", 23);
    \u0275\u0275elementStart(31, "div", 24);
    \u0275\u0275element(32, "i", 25);
    \u0275\u0275elementStart(33, "span");
    \u0275\u0275conditionalCreate(34, ProductDetail_Conditional_0_Case_34_Template, 4, 0)(35, ProductDetail_Conditional_0_Case_35_Template, 4, 0)(36, ProductDetail_Conditional_0_Case_36_Template, 4, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(37, ProductDetail_Conditional_0_Conditional_37_Template, 2, 0, "button", 26)(38, ProductDetail_Conditional_0_Conditional_38_Template, 2, 0, "button", 26)(39, ProductDetail_Conditional_0_Conditional_39_Template, 3, 0, "button", 27);
    \u0275\u0275elementStart(40, "button", 28);
    \u0275\u0275listener("click", function ProductDetail_Conditional_0_Template_button_click_40_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.toggleWishlist());
    });
    \u0275\u0275element(41, "i", 29);
    \u0275\u0275text(42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "p", 30);
    \u0275\u0275element(44, "i", 31);
    \u0275\u0275text(45, " Secure checkout \xB7 Easy returns ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(46, "app-product-reviews", 32);
    \u0275\u0275conditionalCreate(47, ProductDetail_Conditional_0_Conditional_47_Template, 6, 0, "section", 33);
    \u0275\u0275conditionalCreate(48, ProductDetail_Conditional_0_Conditional_48_Template, 5, 2, "div", 34);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_17_0;
    const item_r2 = ctx;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275conditional(item_r2.category ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.shownOnSale() ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_4_0 = ctx_r3.currentImage()) ? 9 : 10, tmp_4_0);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r3.gallery().length > 1 ? 12 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r2.brand || "Scott. collection");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r2.name);
    \u0275\u0275advance();
    \u0275\u0275conditional((item_r2.reviews_count ?? 0) > 0 ? 18 : 19);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(23, 32, ctx_r3.shownPrice()));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.shownOnSale() ? 24 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(27, 34, ctx_r3.shownPrice()));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r2.description);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r2.has_variants && ctx_r3.optionGroups().length > 0 ? 30 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("in-stock", ctx_r3.shownStock() === "in_stock")("low-stock", ctx_r3.shownStock() === "low_stock")("out-stock", ctx_r3.shownStock() === "out_of_stock");
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_17_0 = ctx_r3.shownStock()) === "in_stock" ? 34 : tmp_17_0 === "low_stock" ? 35 : 36);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(item_r2.has_variants && !ctx_r3.selectedVariant() ? 37 : ctx_r3.shownStock() === "out_of_stock" ? 38 : 39);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("saved", ctx_r3.isSaved());
    \u0275\u0275property("disabled", ctx_r3.saving());
    \u0275\u0275attribute("aria-pressed", ctx_r3.isSaved());
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-heart", !ctx_r3.isSaved())("bi-heart-fill", ctx_r3.isSaved());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.isSaved() ? "Saved to wishlist" : "Save to wishlist", " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("product", item_r2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.related().length ? 47 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.lightboxOpen() ? 48 : -1);
  }
}
function ProductDetail_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 1)(1, "h2");
    \u0275\u0275text(2, "Product not found");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "This product does not exist or is no longer available.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "a", 3);
    \u0275\u0275text(6, "View all products");
    \u0275\u0275elementEnd()();
  }
}
function ProductDetail_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 2)(1, "div", 58);
    \u0275\u0275element(2, "div", 59);
    \u0275\u0275elementStart(3, "div", 60);
    \u0275\u0275element(4, "span")(5, "span")(6, "span");
    \u0275\u0275elementEnd()()();
  }
}
var ProductDetail = class _ProductDetail {
  route = inject(ActivatedRoute);
  router = inject(Router);
  catalog = inject(CatalogService);
  cart = inject(CartStore);
  wishlist = inject(WishlistStore);
  auth = inject(AuthService);
  // Signals: the template updates automatically when they change
  product = signal(null, ...ngDevMode ? [{ debugName: "product" }] : []);
  related = signal([], ...ngDevMode ? [{ debugName: "related" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  notFound = signal(false, ...ngDevMode ? [{ debugName: "notFound" }] : []);
  // ---- Gallery ----
  selectedIndex = signal(0, ...ngDevMode ? [{ debugName: "selectedIndex" }] : []);
  // which picture is shown
  zoomOrigin = signal("50% 50%", ...ngDevMode ? [{ debugName: "zoomOrigin" }] : []);
  // where the zoom is centered (follows the mouse)
  zooming = signal(false, ...ngDevMode ? [{ debugName: "zooming" }] : []);
  // true while the mouse is over the picture
  lightboxOpen = signal(false, ...ngDevMode ? [{ debugName: "lightboxOpen" }] : []);
  // the full-screen viewer
  // All pictures of the product: the main one first, then the others
  gallery = computed(() => {
    const item = this.product();
    if (!item) {
      return [];
    }
    const images = [...item.images ?? []].sort((a, b) => Number(b.is_main) - Number(a.is_main));
    if (images.length > 0) {
      return images.map((image) => ({
        url: image.url,
        alt: image.alt_text || item.name
      }));
    }
    return item.main_image ? [{ url: item.main_image, alt: item.name }] : [];
  }, ...ngDevMode ? [{ debugName: "gallery" }] : []);
  // The picture that is shown right now
  currentImage = computed(() => this.gallery()[this.selectedIndex()] ?? null, ...ngDevMode ? [{ debugName: "currentImage" }] : []);
  // ---- Wishlist ----
  saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : []);
  isSaved = computed(() => {
    const item = this.product();
    return item ? this.wishlist.has(item.id) : false;
  }, ...ngDevMode ? [{ debugName: "isSaved" }] : []);
  // ---- Variants (Size, Color...) ----
  // The customer's choices: option type id -> value id
  selectedOptions = signal({}, ...ngDevMode ? [{ debugName: "selectedOptions" }] : []);
  // The pickers, built from the variants of the product
  optionGroups = computed(() => {
    const groups = /* @__PURE__ */ new Map();
    for (const variant of this.product()?.variants ?? []) {
      if (variant.is_active === false) {
        continue;
      }
      for (const option of variant.options) {
        let group = groups.get(option.attribute_id);
        if (!group) {
          group = {
            id: option.attribute_id,
            name: option.attribute,
            values: []
          };
          groups.set(option.attribute_id, group);
        }
        if (!group.values.some((value) => value.id === option.value_id)) {
          group.values.push({ id: option.value_id, value: option.value });
        }
      }
    }
    return [...groups.values()];
  }, ...ngDevMode ? [{ debugName: "optionGroups" }] : []);
  // The variant that matches ALL the choices (null until everything is chosen)
  selectedVariant = computed(() => {
    const groups = this.optionGroups();
    const chosen = this.selectedOptions();
    if (groups.length === 0 || groups.some((group) => !chosen[group.id])) {
      return null;
    }
    return this.findVariant(chosen);
  }, ...ngDevMode ? [{ debugName: "selectedVariant" }] : []);
  // What the page shows: the variant when one is chosen, otherwise the product
  shownPrice = computed(() => this.selectedVariant()?.current_price ?? this.product()?.current_price ?? 0, ...ngDevMode ? [{ debugName: "shownPrice" }] : []);
  shownOnSale = computed(() => this.selectedVariant()?.on_sale ?? this.product()?.on_sale ?? false, ...ngDevMode ? [{ debugName: "shownOnSale" }] : []);
  shownOldPrice = computed(() => {
    const variant = this.selectedVariant();
    return variant ? variant.price ?? this.product()?.price ?? 0 : this.product()?.price ?? 0;
  }, ...ngDevMode ? [{ debugName: "shownOldPrice" }] : []);
  shownStock = computed(() => this.selectedVariant()?.stock_status ?? this.product()?.stock_status ?? "out_of_stock", ...ngDevMode ? [{ debugName: "shownStock" }] : []);
  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get("slug");
      if (slug) {
        this.loadProduct(slug);
      }
    });
  }
  loadProduct(slug) {
    this.loading.set(true);
    this.notFound.set(false);
    this.catalog.getProduct(slug).subscribe({
      next: (response) => {
        this.product.set(response.data);
        this.related.set(response.related);
        this.loading.set(false);
        this.selectedIndex.set(0);
        this.zooming.set(false);
        this.lightboxOpen.set(false);
        this.selectedOptions.set({});
        window.scrollTo({ top: 0 });
      },
      error: () => {
        this.product.set(null);
        this.notFound.set(true);
        this.loading.set(false);
      }
    });
  }
  addProductToCart() {
    const product = this.product();
    if (!product) {
      return;
    }
    this.cart.add(product, 1, this.selectedVariant()).subscribe({
      next: () => showToast("success", "Added to cart"),
      error: (err) => showToast("error", this.cart.errorMessage(err))
    });
  }
  // The "Save to wishlist" button: save the product, or remove it if it is already saved
  toggleWishlist() {
    const product = this.product();
    if (!product) {
      return;
    }
    if (!this.auth.isLoggedIn()) {
      showToast("error", "Please sign in to save products.");
      this.router.navigateByUrl("/login");
      return;
    }
    if (this.saving()) {
      return;
    }
    this.saving.set(true);
    const request = this.isSaved() ? this.wishlist.remove(product.id) : this.wishlist.add(product.id);
    request.subscribe({
      next: () => {
        this.saving.set(false);
        showToast("success", this.isSaved() ? "Saved to your wishlist" : "Removed from your wishlist");
      },
      error: (err) => {
        this.saving.set(false);
        showToast("error", apiErrorMessage(err));
      }
    });
  }
  // ---- Variant actions ----
  // Click a value: choose it, or click it again to un-choose it
  chooseOption(groupId, valueId) {
    const current = this.selectedOptions();
    let next;
    if (current[groupId] === valueId) {
      next = __spreadValues({}, current);
      delete next[groupId];
    } else {
      next = __spreadProps(__spreadValues({}, current), { [groupId]: valueId });
      if (!this.findVariant(next, true)) {
        next = { [groupId]: valueId };
      }
    }
    this.selectedOptions.set(next);
  }
  // The text after the option name, e.g. "M"
  chosenLabel(group) {
    const valueId = this.selectedOptions()[group.id];
    return group.values.find((value) => value.id === valueId)?.value ?? "";
  }
  // True when this value would give only out-of-stock variants (with the other choices kept)
  isSoldOut(groupId, valueId) {
    const test = __spreadProps(__spreadValues({}, this.selectedOptions()), { [groupId]: valueId });
    const matches = this.matchingVariants(test, true);
    return matches.length > 0 && matches.every((variant) => variant.stock_status === "out_of_stock");
  }
  // Active variants that have all the chosen options.
  // partial = true: not every option type has to be chosen yet.
  matchingVariants(chosen, partial) {
    const groups = this.optionGroups();
    const entries = partial ? Object.entries(chosen).map(([groupId, valueId]) => [Number(groupId), valueId]) : groups.map((group) => [group.id, chosen[group.id]]);
    return (this.product()?.variants ?? []).filter((variant) => variant.is_active !== false && entries.every(([groupId, valueId]) => variant.options.some((option) => option.attribute_id === groupId && option.value_id === valueId)));
  }
  findVariant(chosen, partial = false) {
    return this.matchingVariants(chosen, partial)[0] ?? null;
  }
  // ---- Gallery actions ----
  selectImage(index) {
    this.selectedIndex.set(index);
  }
  // Move the zoom to the spot under the mouse (as a percentage of the picture)
  onMouseMove(event) {
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width * 100;
    const y = (event.clientY - box.top) / box.height * 100;
    this.zoomOrigin.set(`${x}% ${y}%`);
    this.zooming.set(true);
  }
  openLightbox() {
    if (this.currentImage()) {
      this.zooming.set(false);
      this.lightboxOpen.set(true);
    }
  }
  closeLightbox() {
    this.lightboxOpen.set(false);
  }
  // Go to the next (+1) or previous (-1) picture, and wrap around at the ends
  step(direction) {
    const total = this.gallery().length;
    if (total < 2) {
      return;
    }
    this.selectedIndex.update((index) => (index + direction + total) % total);
  }
  // Keyboard: Esc closes the viewer, the arrow keys change the picture
  onKeyDown(event) {
    if (!this.lightboxOpen()) {
      return;
    }
    if (event.key === "Escape") {
      this.closeLightbox();
    } else if (event.key === "ArrowRight") {
      this.step(1);
    } else if (event.key === "ArrowLeft") {
      this.step(-1);
    }
  }
  static \u0275fac = function ProductDetail_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProductDetail)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductDetail, selectors: [["app-product-detail"]], hostBindings: function ProductDetail_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("keydown", function ProductDetail_keydown_HostBindingHandler($event) {
        return ctx.onKeyDown($event);
      }, \u0275\u0275resolveDocument);
    }
  }, decls: 3, vars: 1, consts: [[1, "detail-page", "container", "py-4", "py-lg-5"], [1, "detail-page", "container", "py-5", "text-center"], [1, "detail-page", "container", "py-5"], ["routerLink", "/product-page", 1, "back-link"], [1, "bi", "bi-arrow-left"], [1, "detail-card"], [1, "gallery-column"], [1, "product-visual"], [1, "category-badge"], [1, "sale-badge"], [1, "zoom-frame"], [1, "no-image"], [1, "image-glow"], [1, "thumb-row"], [1, "product-info"], [1, "eyebrow"], ["href", "#reviews", 1, "rating-link"], [1, "no-reviews"], [1, "price-block"], [1, "price"], [1, "old-price"], [1, "price-khr"], [1, "description"], [1, "option-groups"], [1, "purchase-note"], [1, "stock-icon", "bi", "bi-box-seam"], ["disabled", "", 1, "add-button"], [1, "add-button"], ["type", "button", 1, "wishlist-detail-button", 3, "click", "disabled"], [1, "bi"], [1, "secure-note"], [1, "bi", "bi-shield-check"], [3, "product"], [1, "related-section"], [1, "lightbox"], [1, "zoom-frame", 3, "mousemove", "mouseleave", "click"], [1, "product-image", 3, "src", "alt"], ["type", "button", 1, "thumb", 3, "active"], ["type", "button", 1, "thumb", 3, "click"], [3, "src", "alt"], [3, "rating", "count"], [1, "option-group"], [1, "option-title"], [1, "option-values"], ["type", "button", 1, "option-chip", 3, "active", "sold-out"], ["type", "button", 1, "option-chip", 3, "click"], [1, "add-button", 3, "click"], [1, "bi", "bi-bag-plus"], [1, "related-grid"], [1, "lightbox", 3, "click"], ["type", "button", "aria-label", "Close", 1, "lightbox-close", 3, "click"], [1, "bi", "bi-x-lg"], [1, "lightbox-image", 3, "src", "alt"], ["type", "button", "aria-label", "Previous picture", 1, "lightbox-arrow", "left", 3, "click"], [1, "bi", "bi-chevron-left"], ["type", "button", "aria-label", "Next picture", 1, "lightbox-arrow", "right", 3, "click"], [1, "bi", "bi-chevron-right"], [1, "lightbox-image", 3, "click", "src", "alt"], [1, "loading-card"], [1, "loading-image"], [1, "loading-lines"]], template: function ProductDetail_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, ProductDetail_Conditional_0_Template, 49, 36, "main", 0)(1, ProductDetail_Conditional_1_Template, 7, 0, "main", 1)(2, ProductDetail_Conditional_2_Template, 7, 0, "main", 2);
    }
    if (rf & 2) {
      let tmp_0_0;
      \u0275\u0275conditional((tmp_0_0 = ctx.product()) ? 0 : ctx.notFound() ? 1 : 2, tmp_0_0);
    }
  }, dependencies: [
    RouterLink,
    ProductCard,
    ProductReviews,
    StarRating,
    CurrencyPipe,
    toKHRPipe
  ], styles: ["\n\n.detail-page[_ngcontent-%COMP%] {\n  padding-bottom: 60px;\n  color: var(--ink);\n}\n.back-link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 24px;\n  color: var(--muted);\n  text-decoration: none;\n  font-size: 0.9rem;\n  transition: color 0.2s ease;\n}\n.back-link[_ngcontent-%COMP%]:hover {\n  color: var(--ink);\n}\n.detail-card[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1.05fr 0.95fr;\n  gap: 0;\n  margin-inline: auto;\n  max-width: 1080px;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-feature);\n  overflow: hidden;\n}\n.product-visual[_ngcontent-%COMP%] {\n  align-self: start;\n  aspect-ratio: 1 / 1;\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--color-surface-subtle);\n  overflow: hidden;\n}\n.product-image[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  padding: clamp(20px, 5vw, 48px);\n  display: block;\n  transition: transform 0.4s ease;\n}\n.product-visual[_ngcontent-%COMP%]:hover   .product-image[_ngcontent-%COMP%] {\n  transform: scale(1.04);\n}\n.no-image[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  position: absolute;\n  inset: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  color: var(--muted);\n  background: var(--color-surface-subtle);\n}\n.no-image[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  opacity: 0.5;\n}\n.no-image[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n}\n.category-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 22px;\n  left: 22px;\n  z-index: 3;\n  padding: 8px 14px;\n  background: rgb(255 255 255 / 0.9);\n  color: var(--ink);\n  border: 1px solid var(--line);\n  border-radius: 30px;\n  font-size: 0.75rem;\n  font-weight: 500;\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.sale-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 22px;\n  right: 22px;\n  z-index: 3;\n  padding: 7px 12px;\n  background: var(--accent);\n  color: white;\n  border-radius: 30px;\n  font-size: 0.75rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.image-caption[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 22px;\n  left: 22px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--muted);\n  font-size: 0.8rem;\n}\n.image-caption[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n}\n.product-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  padding: 36px;\n}\n.product-heading[_ngcontent-%COMP%] {\n  margin-bottom: 25px;\n}\n.eyebrow[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n  color: var(--muted);\n  font-size: 0.75rem;\n  font-weight: 600;\n  letter-spacing: 2px;\n  text-transform: uppercase;\n}\n.product-info[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-family: var(--font-display);\n  font-size: clamp(1.7rem, 2.5vw, 2.5rem);\n  font-weight: 650;\n  line-height: 1.25;\n  margin-bottom: 12px;\n  letter-spacing: -0.8px;\n}\n.product-subtitle[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--muted, #888);\n  font-size: 0.95rem;\n}\n.price-block[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n}\n.price-main[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.price[_ngcontent-%COMP%] {\n  font-size: 1.85rem;\n  font-weight: 700;\n  color: var(--ink);\n}\n.old-price[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 1rem;\n  text-decoration: line-through;\n}\n.price-khr[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 5px;\n  color: var(--muted);\n  font-size: 0.95rem;\n}\n.info-divider[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 1px;\n  background: var(--line);\n  margin-bottom: 24px;\n}\n.description-section[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n}\n.description-section[_ngcontent-%COMP%]   h6[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  font-weight: 600;\n  margin-bottom: 10px;\n}\n.description[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.95rem;\n  line-height: 1.8;\n  margin: 0;\n}\n.purchase-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 16px;\n  margin-bottom: 24px;\n  border-radius: 12px;\n  border: 1px solid var(--line);\n  background: var(--color-surface-subtle);\n}\n.stock-icon[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 10px;\n  background: var(--color-surface-subtle);\n  color: var(--ink);\n  font-size: 1.1rem;\n}\n.stock-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.stock-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  font-weight: 600;\n}\n.stock-text[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: var(--muted);\n}\n.purchase-note.in-stock[_ngcontent-%COMP%]   .stock-icon[_ngcontent-%COMP%] {\n  background: #e8f5ec;\n  color: var(--color-success);\n}\n.purchase-note.low-stock[_ngcontent-%COMP%]   .stock-icon[_ngcontent-%COMP%] {\n  background: #fff3df;\n  color: var(--color-warning);\n}\n.purchase-note.out-stock[_ngcontent-%COMP%]   .stock-icon[_ngcontent-%COMP%] {\n  background: #f1e8e8;\n  color: var(--color-danger);\n}\n.add-button[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 54px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  padding: 14px 20px;\n  background: var(--ink);\n  color: #fff;\n  border: 1px solid var(--ink);\n  border-radius: 10px;\n  font-size: 0.95rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.25s ease;\n}\n.add-button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent);\n  border-color: var(--accent);\n  transform: translateY(-2px);\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.12);\n}\n.add-button[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n}\n.add-button[_ngcontent-%COMP%]:disabled {\n  background: var(--muted);\n  border-color: var(--muted);\n  color: #fff;\n  cursor: not-allowed;\n  transform: none;\n  box-shadow: none;\n}\n.service-benefits[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px 18px;\n  margin-top: 22px;\n}\n.benefit[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  color: var(--muted);\n  font-size: 0.75rem;\n}\n.benefit[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n}\n.related-section[_ngcontent-%COMP%] {\n  margin-top: 70px;\n}\n.related-heading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 20px;\n  margin-bottom: 25px;\n}\n.related-heading[_ngcontent-%COMP%]   .eyebrow[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n}\n.related-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 650;\n  letter-spacing: -0.5px;\n  margin: 0;\n}\n.view-all-link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--ink);\n  text-decoration: none;\n  font-size: 0.9rem;\n  font-weight: 500;\n  transition: gap 0.2s ease;\n}\n.view-all-link[_ngcontent-%COMP%]:hover {\n  gap: 12px;\n}\n.related-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 20px;\n}\n.empty-state[_ngcontent-%COMP%] {\n  min-height: 400px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n}\n.empty-icon[_ngcontent-%COMP%] {\n  width: 75px;\n  height: 75px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--color-surface-subtle);\n  border-radius: 50%;\n  margin-bottom: 20px;\n}\n.empty-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  color: var(--muted);\n}\n.empty-state[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  margin-bottom: 10px;\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--muted);\n  margin-bottom: 22px;\n}\n.empty-button[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 18px;\n  background: #222;\n  color: #fff;\n  border-radius: 8px;\n  text-decoration: none;\n  transition: background 0.2s ease;\n}\n.empty-button[_ngcontent-%COMP%]:hover {\n  background: #444;\n}\n.loading-card[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 30px;\n  padding: 25px;\n  border: 1px solid var(--line);\n  border-radius: 20px;\n}\n.loading-image[_ngcontent-%COMP%], \n.loading-lines[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e7e7e7 50%,\n      #f0f0f0 75%);\n  background-size: 200% 100%;\n  animation: _ngcontent-%COMP%_skeleton-loading 1.5s infinite;\n  border-radius: 10px;\n}\n.loading-image[_ngcontent-%COMP%] {\n  min-height: 400px;\n}\n.loading-lines[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n  padding: 30px 0;\n}\n.loading-lines[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  height: 18px;\n  width: 100%;\n}\n.loading-lines[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:first-child {\n  height: 35px;\n  width: 70%;\n}\n.loading-lines[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:last-child {\n  width: 45%;\n}\n@keyframes _ngcontent-%COMP%_skeleton-loading {\n  0% {\n    background-position: 200% 0;\n  }\n  100% {\n    background-position: -200% 0;\n  }\n}\n@media (max-width: 991px) {\n  .detail-card[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n  .product-info[_ngcontent-%COMP%] {\n    padding: 30px;\n  }\n  .related-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n}\n@media (max-width: 767px) {\n  .detail-card[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    border-radius: 14px;\n  }\n  .product-image[_ngcontent-%COMP%] {\n    padding: 25px;\n  }\n  .product-info[_ngcontent-%COMP%] {\n    padding: 25px 20px;\n  }\n  .product-info[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 1.7rem;\n  }\n  .price[_ngcontent-%COMP%] {\n    font-size: 1.6rem;\n  }\n  .service-benefits[_ngcontent-%COMP%] {\n    gap: 12px;\n  }\n  .related-section[_ngcontent-%COMP%] {\n    margin-top: 45px;\n  }\n  .related-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 1.5rem;\n  }\n  .related-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 14px;\n  }\n  .loading-card[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .loading-image[_ngcontent-%COMP%] {\n    min-height: 300px;\n  }\n}\n.gallery-column[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.zoom-frame[_ngcontent-%COMP%] {\n  border-radius: inherit;\n  cursor: zoom-in;\n  display: block;\n  overflow: hidden;\n}\n.zoom-frame[_ngcontent-%COMP%]   .product-image[_ngcontent-%COMP%] {\n  transition: transform 0.15s ease-out;\n}\n.zoom-frame[_ngcontent-%COMP%]   .product-image.zoomed[_ngcontent-%COMP%] {\n  transform: scale(2);\n}\n.thumb-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.6rem;\n  margin-top: 0.8rem;\n}\n.thumb[_ngcontent-%COMP%] {\n  background: white;\n  border: 2px solid transparent;\n  border-radius: 10px;\n  cursor: pointer;\n  height: 64px;\n  overflow: hidden;\n  padding: 0;\n  width: 64px;\n}\n.thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  height: 100%;\n  object-fit: cover;\n  width: 100%;\n}\n.thumb.active[_ngcontent-%COMP%] {\n  border-color: #111827;\n}\n.wishlist-detail-button[_ngcontent-%COMP%] {\n  align-items: center;\n  background: transparent;\n  border: 1px solid #d1d5db;\n  border-radius: 10px;\n  color: #374151;\n  cursor: pointer;\n  display: inline-flex;\n  font-size: 0.9rem;\n  font-weight: 700;\n  gap: 0.5rem;\n  margin-top: 0.8rem;\n  padding: 0.7rem 1.1rem;\n}\n.wishlist-detail-button[_ngcontent-%COMP%]:hover, \n.wishlist-detail-button.saved[_ngcontent-%COMP%] {\n  border-color: #e11d48;\n  color: #e11d48;\n}\n.wishlist-detail-button[_ngcontent-%COMP%]:disabled {\n  cursor: wait;\n  opacity: 0.6;\n}\n.lightbox[_ngcontent-%COMP%] {\n  align-items: center;\n  background: rgb(0 0 0 / 0.88);\n  display: flex;\n  inset: 0;\n  justify-content: center;\n  position: fixed;\n  z-index: 2000;\n}\n.lightbox-image[_ngcontent-%COMP%] {\n  border-radius: 8px;\n  max-height: 90vh;\n  max-width: 90vw;\n  object-fit: contain;\n}\n.lightbox-close[_ngcontent-%COMP%], \n.lightbox-arrow[_ngcontent-%COMP%] {\n  align-items: center;\n  background: rgb(255 255 255 / 0.15);\n  border: 0;\n  border-radius: 50%;\n  color: white;\n  cursor: pointer;\n  display: flex;\n  font-size: 1.2rem;\n  height: 2.8rem;\n  justify-content: center;\n  position: absolute;\n  width: 2.8rem;\n}\n.lightbox-close[_ngcontent-%COMP%] {\n  right: 1.2rem;\n  top: 1.2rem;\n}\n.lightbox-arrow[_ngcontent-%COMP%] {\n  top: 50%;\n  transform: translateY(-50%);\n}\n.lightbox-arrow.left[_ngcontent-%COMP%] {\n  left: 1.2rem;\n}\n.lightbox-arrow.right[_ngcontent-%COMP%] {\n  right: 1.2rem;\n}\n.lightbox-close[_ngcontent-%COMP%]:hover, \n.lightbox-arrow[_ngcontent-%COMP%]:hover {\n  background: rgb(255 255 255 / 0.3);\n}\n.rating-link[_ngcontent-%COMP%] {\n  color: inherit;\n  display: inline-block;\n  text-decoration: none;\n}\n.no-reviews[_ngcontent-%COMP%] {\n  color: #9ca3af;\n  font-size: 0.82rem;\n  margin: 0 0 0.6rem;\n}\n.option-groups[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin: 1.4rem 0;\n}\n.option-title[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.8rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  margin: 0 0 0.5rem;\n  text-transform: uppercase;\n}\n.option-title[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--ink);\n}\n.option-values[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.option-chip[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 10px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.88rem;\n  font-weight: 600;\n  min-width: 3rem;\n  padding: 0.55rem 1rem;\n  transition: border-color 0.15s ease;\n}\n.option-chip[_ngcontent-%COMP%]:hover {\n  border-color: var(--ink);\n}\n.option-chip.active[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border-color: var(--ink);\n  color: white;\n}\n.option-chip.sold-out[_ngcontent-%COMP%] {\n  color: var(--muted);\n  opacity: 0.6;\n  text-decoration: line-through;\n}\n@media (max-width: 400px) {\n  .related-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .related-heading[_ngcontent-%COMP%] {\n    align-items: flex-start;\n    flex-direction: column;\n  }\n}\n/*# sourceMappingURL=product-detail.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProductDetail, [{
    type: Component,
    args: [{ selector: "app-product-detail", standalone: true, imports: [
      CurrencyPipe,
      toKHRPipe,
      RouterLink,
      ProductCard,
      ProductReviews,
      StarRating
    ], template: `@if (product(); as item) {\r
<main class="detail-page container py-4 py-lg-5">\r
  <a routerLink="/product-page" class="back-link">\r
    <i class="bi bi-arrow-left"></i> Back to products\r
  </a>\r
\r
  <section class="detail-card">\r
    <div class="gallery-column">\r
      <div class="product-visual">\r
        @if (item.category) {\r
        <span class="category-badge">{{ item.category.name }}</span>\r
        } @if (shownOnSale()) {\r
        <span class="sale-badge">On sale</span>\r
        } @if (currentImage(); as image) {\r
        <!-- Move the mouse to zoom, click to open the big viewer -->\r
        <div\r
          class="zoom-frame"\r
          (mousemove)="onMouseMove($event)"\r
          (mouseleave)="zooming.set(false)"\r
          (click)="openLightbox()"\r
        >\r
          <img\r
            [src]="image.url"\r
            [alt]="image.alt"\r
            class="product-image"\r
            [class.zoomed]="zooming()"\r
            [style.transform-origin]="zoomOrigin()"\r
          />\r
        </div>\r
        } @else {\r
        <div class="no-image">No image yet</div>\r
        }\r
        <div class="image-glow"></div>\r
      </div>\r
\r
      <!-- Thumbnails (only when there is more than one picture) -->\r
      @if (gallery().length > 1) {\r
      <div class="thumb-row">\r
        @for (image of gallery(); track image.url; let i = $index) {\r
        <button\r
          type="button"\r
          class="thumb"\r
          [class.active]="i === selectedIndex()"\r
          (click)="selectImage(i)"\r
          [attr.aria-label]="'Show picture ' + (i + 1)"\r
        >\r
          <img [src]="image.url" [alt]="image.alt" />\r
        </button>\r
        }\r
      </div>\r
      }\r
    </div>\r
    <div class="product-info">\r
      <p class="eyebrow">{{ item.brand || 'Scott. collection' }}</p>\r
      <h1>{{ item.name }}</h1>\r
      @if ((item.reviews_count ?? 0) > 0) {\r
      <a href="#reviews" class="rating-link">\r
        <app-star-rating\r
          [rating]="item.rating_average ?? 0"\r
          [count]="item.reviews_count ?? 0"\r
        />\r
      </a>\r
      } @else {\r
      <p class="no-reviews">No reviews yet</p>\r
      }\r
\r
      <div class="price-block">\r
        <span class="price">{{ shownPrice() | currency }}</span>\r
        @if (shownOnSale()) {\r
        <span class="old-price">{{ shownOldPrice() | currency }}</span>\r
        }\r
        <span class="price-khr">{{ shownPrice() | toKHR }}</span>\r
      </div>\r
\r
      <p class="description">{{ item.description }}</p>\r
\r
      <!-- Option pickers (only for products with variants) -->\r
      @if (item.has_variants && optionGroups().length > 0) {\r
      <div class="option-groups">\r
        @for (group of optionGroups(); track group.id) {\r
        <div class="option-group">\r
          <p class="option-title">\r
            {{ group.name }} @if (chosenLabel(group)) { :\r
            <strong>{{ chosenLabel(group) }}</strong>\r
            }\r
          </p>\r
          <div class="option-values">\r
            @for (value of group.values; track value.id) {\r
            <button\r
              type="button"\r
              class="option-chip"\r
              [class.active]="selectedOptions()[group.id] === value.id"\r
              [class.sold-out]="isSoldOut(group.id, value.id)"\r
              [attr.aria-pressed]="selectedOptions()[group.id] === value.id"\r
              (click)="chooseOption(group.id, value.id)"\r
            >\r
              {{ value.value }}\r
            </button>\r
            }\r
          </div>\r
        </div>\r
        }\r
      </div>\r
      }\r
\r
      <div\r
        class="purchase-note"\r
        [class.in-stock]="shownStock() === 'in_stock'"\r
        [class.low-stock]="shownStock() === 'low_stock'"\r
        [class.out-stock]="shownStock() === 'out_of_stock'"\r
      >\r
        <i class="stock-icon bi bi-box-seam"></i>\r
        <span>\r
          @switch (shownStock()) { @case ('in_stock') {\r
          <strong>In stock</strong><br />Packed with care from Phnom Penh }\r
          @case ('low_stock') { <strong>Only a few left</strong><br />Order soon\r
          before it sells out } @default { <strong>Out of stock</strong\r
          ><br />This item is not available right now } }\r
        </span>\r
      </div>\r
\r
      @if (item.has_variants && !selectedVariant()) {\r
      <button class="add-button" disabled>Choose your options</button>\r
      } @else if (shownStock() === 'out_of_stock') {\r
      <button class="add-button" disabled>Out of stock</button>\r
      } @else {\r
      <button class="add-button" (click)="addProductToCart()">\r
        Add to cart <i class="bi bi-bag-plus"></i>\r
      </button>\r
      }\r
      <button\r
        type="button"\r
        class="wishlist-detail-button"\r
        [class.saved]="isSaved()"\r
        [disabled]="saving()"\r
        (click)="toggleWishlist()"\r
        [attr.aria-pressed]="isSaved()"\r
      >\r
        <i\r
          class="bi"\r
          [class.bi-heart]="!isSaved()"\r
          [class.bi-heart-fill]="isSaved()"\r
        ></i>\r
        {{ isSaved() ? 'Saved to wishlist' : 'Save to wishlist' }}\r
      </button>\r
      <p class="secure-note">\r
        <i class="bi bi-shield-check"></i> Secure checkout \xB7 Easy returns\r
      </p>\r
    </div>\r
  </section>\r
\r
  <app-product-reviews [product]="item" />\r
\r
  @if (related().length) {\r
  <section class="related-section">\r
    <h2>You may also like</h2>\r
    <div class="related-grid">\r
      @for (relatedItem of related(); track relatedItem.id) {\r
      <app-product-card [product]="relatedItem"></app-product-card>\r
      }\r
    </div>\r
  </section>\r
  }\r
  <!-- Full-screen viewer -->\r
  @if (lightboxOpen()) {\r
  <div class="lightbox" (click)="closeLightbox()">\r
    <button\r
      type="button"\r
      class="lightbox-close"\r
      (click)="closeLightbox()"\r
      aria-label="Close"\r
    >\r
      <i class="bi bi-x-lg"></i>\r
    </button>\r
\r
    @if (gallery().length > 1) {\r
    <button\r
      type="button"\r
      class="lightbox-arrow left"\r
      (click)="step(-1); $event.stopPropagation()"\r
      aria-label="Previous picture"\r
    >\r
      <i class="bi bi-chevron-left"></i>\r
    </button>\r
    <button\r
      type="button"\r
      class="lightbox-arrow right"\r
      (click)="step(1); $event.stopPropagation()"\r
      aria-label="Next picture"\r
    >\r
      <i class="bi bi-chevron-right"></i>\r
    </button>\r
    } @if (currentImage(); as image) {\r
    <img\r
      [src]="image.url"\r
      [alt]="image.alt"\r
      class="lightbox-image"\r
      (click)="$event.stopPropagation()"\r
    />\r
    }\r
  </div>\r
  }\r
</main>\r
} @else if (notFound()) {\r
<main class="detail-page container py-5 text-center">\r
  <h2>Product not found</h2>\r
  <p>This product does not exist or is no longer available.</p>\r
  <a routerLink="/product-page" class="back-link">View all products</a>\r
</main>\r
} @else {\r
<main class="detail-page container py-5">\r
  <div class="loading-card">\r
    <div class="loading-image"></div>\r
    <div class="loading-lines"><span></span><span></span><span></span></div>\r
  </div>\r
</main>\r
}\r
`, styles: ["/* src/app/product-detail/product-detail.css */\n.detail-page {\n  padding-bottom: 60px;\n  color: var(--ink);\n}\n.back-link {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 24px;\n  color: var(--muted);\n  text-decoration: none;\n  font-size: 0.9rem;\n  transition: color 0.2s ease;\n}\n.back-link:hover {\n  color: var(--ink);\n}\n.detail-card {\n  display: grid;\n  grid-template-columns: 1.05fr 0.95fr;\n  gap: 0;\n  margin-inline: auto;\n  max-width: 1080px;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-feature);\n  overflow: hidden;\n}\n.product-visual {\n  align-self: start;\n  aspect-ratio: 1 / 1;\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--color-surface-subtle);\n  overflow: hidden;\n}\n.product-image {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  padding: clamp(20px, 5vw, 48px);\n  display: block;\n  transition: transform 0.4s ease;\n}\n.product-visual:hover .product-image {\n  transform: scale(1.04);\n}\n.no-image {\n  width: 100%;\n  height: 100%;\n  position: absolute;\n  inset: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  color: var(--muted);\n  background: var(--color-surface-subtle);\n}\n.no-image i {\n  font-size: 2.5rem;\n  opacity: 0.5;\n}\n.no-image span {\n  font-size: 0.9rem;\n}\n.category-badge {\n  position: absolute;\n  top: 22px;\n  left: 22px;\n  z-index: 3;\n  padding: 8px 14px;\n  background: rgb(255 255 255 / 0.9);\n  color: var(--ink);\n  border: 1px solid var(--line);\n  border-radius: 30px;\n  font-size: 0.75rem;\n  font-weight: 500;\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.sale-badge {\n  position: absolute;\n  top: 22px;\n  right: 22px;\n  z-index: 3;\n  padding: 7px 12px;\n  background: var(--accent);\n  color: white;\n  border-radius: 30px;\n  font-size: 0.75rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.image-caption {\n  position: absolute;\n  bottom: 22px;\n  left: 22px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--muted);\n  font-size: 0.8rem;\n}\n.image-caption i {\n  color: var(--accent);\n}\n.product-info {\n  display: flex;\n  flex-direction: column;\n  padding: 36px;\n}\n.product-heading {\n  margin-bottom: 25px;\n}\n.eyebrow {\n  margin-bottom: 12px;\n  color: var(--muted);\n  font-size: 0.75rem;\n  font-weight: 600;\n  letter-spacing: 2px;\n  text-transform: uppercase;\n}\n.product-info h1 {\n  font-family: var(--font-display);\n  font-size: clamp(1.7rem, 2.5vw, 2.5rem);\n  font-weight: 650;\n  line-height: 1.25;\n  margin-bottom: 12px;\n  letter-spacing: -0.8px;\n}\n.product-subtitle {\n  margin: 0;\n  color: var(--muted, #888);\n  font-size: 0.95rem;\n}\n.price-block {\n  margin-bottom: 24px;\n}\n.price-main {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.price {\n  font-size: 1.85rem;\n  font-weight: 700;\n  color: var(--ink);\n}\n.old-price {\n  color: var(--muted);\n  font-size: 1rem;\n  text-decoration: line-through;\n}\n.price-khr {\n  display: block;\n  margin-top: 5px;\n  color: var(--muted);\n  font-size: 0.95rem;\n}\n.info-divider {\n  width: 100%;\n  height: 1px;\n  background: var(--line);\n  margin-bottom: 24px;\n}\n.description-section {\n  margin-bottom: 24px;\n}\n.description-section h6 {\n  font-size: 0.9rem;\n  font-weight: 600;\n  margin-bottom: 10px;\n}\n.description {\n  color: var(--muted);\n  font-size: 0.95rem;\n  line-height: 1.8;\n  margin: 0;\n}\n.purchase-note {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 16px;\n  margin-bottom: 24px;\n  border-radius: 12px;\n  border: 1px solid var(--line);\n  background: var(--color-surface-subtle);\n}\n.stock-icon {\n  width: 42px;\n  height: 42px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 10px;\n  background: var(--color-surface-subtle);\n  color: var(--ink);\n  font-size: 1.1rem;\n}\n.stock-text {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.stock-text strong {\n  font-size: 0.9rem;\n  font-weight: 600;\n}\n.stock-text span {\n  font-size: 0.8rem;\n  color: var(--muted);\n}\n.purchase-note.in-stock .stock-icon {\n  background: #e8f5ec;\n  color: var(--color-success);\n}\n.purchase-note.low-stock .stock-icon {\n  background: #fff3df;\n  color: var(--color-warning);\n}\n.purchase-note.out-stock .stock-icon {\n  background: #f1e8e8;\n  color: var(--color-danger);\n}\n.add-button {\n  width: 100%;\n  min-height: 54px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  padding: 14px 20px;\n  background: var(--ink);\n  color: #fff;\n  border: 1px solid var(--ink);\n  border-radius: 10px;\n  font-size: 0.95rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.25s ease;\n}\n.add-button:hover:not(:disabled) {\n  background: var(--accent);\n  border-color: var(--accent);\n  transform: translateY(-2px);\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.12);\n}\n.add-button i {\n  font-size: 1.1rem;\n}\n.add-button:disabled {\n  background: var(--muted);\n  border-color: var(--muted);\n  color: #fff;\n  cursor: not-allowed;\n  transform: none;\n  box-shadow: none;\n}\n.service-benefits {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px 18px;\n  margin-top: 22px;\n}\n.benefit {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  color: var(--muted);\n  font-size: 0.75rem;\n}\n.benefit i {\n  font-size: 0.95rem;\n}\n.related-section {\n  margin-top: 70px;\n}\n.related-heading {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 20px;\n  margin-bottom: 25px;\n}\n.related-heading .eyebrow {\n  margin-bottom: 8px;\n}\n.related-heading h2 {\n  font-size: 1.8rem;\n  font-weight: 650;\n  letter-spacing: -0.5px;\n  margin: 0;\n}\n.view-all-link {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--ink);\n  text-decoration: none;\n  font-size: 0.9rem;\n  font-weight: 500;\n  transition: gap 0.2s ease;\n}\n.view-all-link:hover {\n  gap: 12px;\n}\n.related-grid {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 20px;\n}\n.empty-state {\n  min-height: 400px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n}\n.empty-icon {\n  width: 75px;\n  height: 75px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--color-surface-subtle);\n  border-radius: 50%;\n  margin-bottom: 20px;\n}\n.empty-icon i {\n  font-size: 1.8rem;\n  color: var(--muted);\n}\n.empty-state h2 {\n  font-size: 1.6rem;\n  margin-bottom: 10px;\n}\n.empty-state p {\n  color: var(--muted);\n  margin-bottom: 22px;\n}\n.empty-button {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 18px;\n  background: #222;\n  color: #fff;\n  border-radius: 8px;\n  text-decoration: none;\n  transition: background 0.2s ease;\n}\n.empty-button:hover {\n  background: #444;\n}\n.loading-card {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 30px;\n  padding: 25px;\n  border: 1px solid var(--line);\n  border-radius: 20px;\n}\n.loading-image,\n.loading-lines span {\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e7e7e7 50%,\n      #f0f0f0 75%);\n  background-size: 200% 100%;\n  animation: skeleton-loading 1.5s infinite;\n  border-radius: 10px;\n}\n.loading-image {\n  min-height: 400px;\n}\n.loading-lines {\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n  padding: 30px 0;\n}\n.loading-lines span {\n  height: 18px;\n  width: 100%;\n}\n.loading-lines span:first-child {\n  height: 35px;\n  width: 70%;\n}\n.loading-lines span:last-child {\n  width: 45%;\n}\n@keyframes skeleton-loading {\n  0% {\n    background-position: 200% 0;\n  }\n  100% {\n    background-position: -200% 0;\n  }\n}\n@media (max-width: 991px) {\n  .detail-card {\n    grid-template-columns: 1fr 1fr;\n  }\n  .product-info {\n    padding: 30px;\n  }\n  .related-grid {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n}\n@media (max-width: 767px) {\n  .detail-card {\n    grid-template-columns: 1fr;\n    border-radius: 14px;\n  }\n  .product-image {\n    padding: 25px;\n  }\n  .product-info {\n    padding: 25px 20px;\n  }\n  .product-info h1 {\n    font-size: 1.7rem;\n  }\n  .price {\n    font-size: 1.6rem;\n  }\n  .service-benefits {\n    gap: 12px;\n  }\n  .related-section {\n    margin-top: 45px;\n  }\n  .related-heading h2 {\n    font-size: 1.5rem;\n  }\n  .related-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 14px;\n  }\n  .loading-card {\n    grid-template-columns: 1fr;\n  }\n  .loading-image {\n    min-height: 300px;\n  }\n}\n.gallery-column {\n  min-width: 0;\n}\n.zoom-frame {\n  border-radius: inherit;\n  cursor: zoom-in;\n  display: block;\n  overflow: hidden;\n}\n.zoom-frame .product-image {\n  transition: transform 0.15s ease-out;\n}\n.zoom-frame .product-image.zoomed {\n  transform: scale(2);\n}\n.thumb-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.6rem;\n  margin-top: 0.8rem;\n}\n.thumb {\n  background: white;\n  border: 2px solid transparent;\n  border-radius: 10px;\n  cursor: pointer;\n  height: 64px;\n  overflow: hidden;\n  padding: 0;\n  width: 64px;\n}\n.thumb img {\n  height: 100%;\n  object-fit: cover;\n  width: 100%;\n}\n.thumb.active {\n  border-color: #111827;\n}\n.wishlist-detail-button {\n  align-items: center;\n  background: transparent;\n  border: 1px solid #d1d5db;\n  border-radius: 10px;\n  color: #374151;\n  cursor: pointer;\n  display: inline-flex;\n  font-size: 0.9rem;\n  font-weight: 700;\n  gap: 0.5rem;\n  margin-top: 0.8rem;\n  padding: 0.7rem 1.1rem;\n}\n.wishlist-detail-button:hover,\n.wishlist-detail-button.saved {\n  border-color: #e11d48;\n  color: #e11d48;\n}\n.wishlist-detail-button:disabled {\n  cursor: wait;\n  opacity: 0.6;\n}\n.lightbox {\n  align-items: center;\n  background: rgb(0 0 0 / 0.88);\n  display: flex;\n  inset: 0;\n  justify-content: center;\n  position: fixed;\n  z-index: 2000;\n}\n.lightbox-image {\n  border-radius: 8px;\n  max-height: 90vh;\n  max-width: 90vw;\n  object-fit: contain;\n}\n.lightbox-close,\n.lightbox-arrow {\n  align-items: center;\n  background: rgb(255 255 255 / 0.15);\n  border: 0;\n  border-radius: 50%;\n  color: white;\n  cursor: pointer;\n  display: flex;\n  font-size: 1.2rem;\n  height: 2.8rem;\n  justify-content: center;\n  position: absolute;\n  width: 2.8rem;\n}\n.lightbox-close {\n  right: 1.2rem;\n  top: 1.2rem;\n}\n.lightbox-arrow {\n  top: 50%;\n  transform: translateY(-50%);\n}\n.lightbox-arrow.left {\n  left: 1.2rem;\n}\n.lightbox-arrow.right {\n  right: 1.2rem;\n}\n.lightbox-close:hover,\n.lightbox-arrow:hover {\n  background: rgb(255 255 255 / 0.3);\n}\n.rating-link {\n  color: inherit;\n  display: inline-block;\n  text-decoration: none;\n}\n.no-reviews {\n  color: #9ca3af;\n  font-size: 0.82rem;\n  margin: 0 0 0.6rem;\n}\n.option-groups {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin: 1.4rem 0;\n}\n.option-title {\n  color: var(--muted);\n  font-size: 0.8rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  margin: 0 0 0.5rem;\n  text-transform: uppercase;\n}\n.option-title strong {\n  color: var(--ink);\n}\n.option-values {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.option-chip {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 10px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.88rem;\n  font-weight: 600;\n  min-width: 3rem;\n  padding: 0.55rem 1rem;\n  transition: border-color 0.15s ease;\n}\n.option-chip:hover {\n  border-color: var(--ink);\n}\n.option-chip.active {\n  background: var(--ink);\n  border-color: var(--ink);\n  color: white;\n}\n.option-chip.sold-out {\n  color: var(--muted);\n  opacity: 0.6;\n  text-decoration: line-through;\n}\n@media (max-width: 400px) {\n  .related-grid {\n    grid-template-columns: 1fr;\n  }\n  .related-heading {\n    align-items: flex-start;\n    flex-direction: column;\n  }\n}\n/*# sourceMappingURL=product-detail.css.map */\n"] }]
  }], null, { onKeyDown: [{
    type: HostListener,
    args: ["document:keydown", ["$event"]]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductDetail, { className: "ProductDetail", filePath: "src/app/product-detail/product-detail.ts", lineNumber: 48 });
})();

// src/app/utils/merge-notice.ts
var import_sweetalert23 = __toESM(require_sweetalert2_all());
function showMergeNotice(result) {
  if (!result) {
    return;
  }
  const problems = [];
  if (result.skipped.length > 0) {
    problems.push(`${result.skipped.length} item(s) could not be added (unavailable, out of stock or already at the maximum)`);
  }
  if (result.adjusted.length > 0) {
    problems.push(`${result.adjusted.length} item(s) were reduced to the available stock`);
  }
  if (problems.length === 0) {
    showToast("success", "Your cart was added to your account");
    return;
  }
  import_sweetalert23.default.fire({
    icon: "info",
    title: "Your cart was updated",
    text: `${problems.join(". ")}.`,
    confirmButtonText: "OK"
  });
}

// src/app/login/login.ts
function Login_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1, "Please enter a valid email address.");
    \u0275\u0275elementEnd();
  }
}
function Login_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1, "Please enter your password.");
    \u0275\u0275elementEnd();
  }
}
function Login_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorMessage());
  }
}
var Login = class _Login {
  fb = inject(FormBuilder);
  auth = inject(AuthService);
  router = inject(Router);
  cart = inject(CartStore);
  // The form and its rules (checked in the browser before anything is sent)
  form = this.fb.nonNullable.group({
    email: ["", [Validators.required, Validators.email]],
    password: ["", [Validators.required]]
  });
  submitting = signal(false, ...ngDevMode ? [{ debugName: "submitting" }] : []);
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  ngOnInit() {
    if (this.auth.isLoggedIn()) {
      this.router.navigateByUrl("/");
    }
  }
  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.errorMessage.set("");
    this.auth.login(this.form.getRawValue()).subscribe({
      next: () => {
        this.cart.syncAfterSignIn().subscribe({
          next: (result) => {
            showMergeNotice(result);
            this.finishSignIn();
          },
          error: () => {
            showToast("warning", "Signed in, but your cart could not be merged. Please try again.");
            this.cart.refresh().subscribe();
            this.finishSignIn();
          }
        });
      },
      error: (err) => {
        this.submitting.set(false);
        this.errorMessage.set(this.messageFor(err));
      }
    });
  }
  finishSignIn() {
    this.submitting.set(false);
    this.router.navigateByUrl("/");
  }
  // Turns an API error into a friendly message
  messageFor(err) {
    switch (err.status) {
      case 0:
        return "Cannot reach the server. Please try again later.";
      case 401:
      case 403:
        return err.error?.message ?? "Sign in failed.";
      case 422:
        return "Please check your email and password.";
      case 429:
        return "Too many attempts. Please wait a minute and try again.";
      default:
        return "Something went wrong. Please try again.";
    }
  }
  static \u0275fac = function Login_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Login)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Login, selectors: [["app-login"]], decls: 24, vars: 6, consts: [[1, "auth-page", "container", "py-4", "py-lg-5"], [1, "auth-card"], [1, "eyebrow"], ["novalidate", "", 3, "ngSubmit", "formGroup"], ["type", "email", "formControlName", "email", "autocomplete", "email", "placeholder", "you@example.com"], [1, "field-error"], ["type", "password", "formControlName", "password", "autocomplete", "current-password"], ["role", "alert", 1, "form-error"], ["type", "submit", 1, "submit-button", 3, "disabled"], [1, "auth-switch"], ["routerLink", "/register"]], template: function Login_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "main", 0)(1, "section", 1)(2, "p", 2);
      \u0275\u0275text(3, "Welcome back");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "h1");
      \u0275\u0275text(5, "Sign in");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "form", 3);
      \u0275\u0275listener("ngSubmit", function Login_Template_form_ngSubmit_6_listener() {
        return ctx.submit();
      });
      \u0275\u0275elementStart(7, "label")(8, "span");
      \u0275\u0275text(9, "Email");
      \u0275\u0275elementEnd();
      \u0275\u0275element(10, "input", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(11, Login_Conditional_11_Template, 2, 0, "p", 5);
      \u0275\u0275elementStart(12, "label")(13, "span");
      \u0275\u0275text(14, "Password");
      \u0275\u0275elementEnd();
      \u0275\u0275element(15, "input", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(16, Login_Conditional_16_Template, 2, 0, "p", 5);
      \u0275\u0275conditionalCreate(17, Login_Conditional_17_Template, 2, 1, "p", 7);
      \u0275\u0275elementStart(18, "button", 8);
      \u0275\u0275text(19);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(20, "p", 9);
      \u0275\u0275text(21, " New here? ");
      \u0275\u0275elementStart(22, "a", 10);
      \u0275\u0275text(23, "Create an account");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275property("formGroup", ctx.form);
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.form.controls.email.touched && ctx.form.controls.email.invalid ? 11 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.form.controls.password.touched && ctx.form.controls.password.invalid ? 16 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.errorMessage() ? 17 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.submitting());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.submitting() ? "Signing in..." : "Sign in", " ");
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], styles: ["\n\n.auth-page[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n}\n.auth-card[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  max-width: 420px;\n  padding: 2rem;\n  width: 100%;\n}\n.auth-card[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.7rem;\n  margin-bottom: 1.5rem;\n}\n.auth-card[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n  margin-bottom: 0.9rem;\n}\n.auth-card[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.auth-card[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.7rem 0.8rem;\n}\n.auth-card[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n  outline: none;\n}\n.field-error[_ngcontent-%COMP%] {\n  color: #c0392b;\n  font-size: 0.8rem;\n  margin: -0.5rem 0 0.9rem;\n}\n.form-error[_ngcontent-%COMP%] {\n  background: #fdecea;\n  border-radius: 8px;\n  color: #c0392b;\n  font-size: 0.85rem;\n  margin-bottom: 1rem;\n  padding: 0.7rem 0.85rem;\n}\n.submit-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.8rem 1rem;\n  width: 100%;\n}\n.submit-button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent);\n}\n.submit-button[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n/*# sourceMappingURL=login.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Login, [{
    type: Component,
    args: [{ selector: "app-login", imports: [ReactiveFormsModule, RouterLink], template: `<main class="auth-page container py-4 py-lg-5">\r
  <section class="auth-card">\r
    <p class="eyebrow">Welcome back</p>\r
    <h1>Sign in</h1>\r
\r
    <form [formGroup]="form" (ngSubmit)="submit()" novalidate>\r
      <label>\r
        <span>Email</span>\r
        <input\r
          type="email"\r
          formControlName="email"\r
          autocomplete="email"\r
          placeholder="you@example.com"\r
        />\r
      </label>\r
      @if (form.controls.email.touched && form.controls.email.invalid) {\r
      <p class="field-error">Please enter a valid email address.</p>\r
      }\r
\r
      <label>\r
        <span>Password</span>\r
        <input\r
          type="password"\r
          formControlName="password"\r
          autocomplete="current-password"\r
        />\r
      </label>\r
      @if (form.controls.password.touched && form.controls.password.invalid) {\r
      <p class="field-error">Please enter your password.</p>\r
      } @if (errorMessage()) {\r
      <p class="form-error" role="alert">{{ errorMessage() }}</p>\r
      }\r
\r
      <button type="submit" class="submit-button" [disabled]="submitting()">\r
        {{ submitting() ? 'Signing in...' : 'Sign in' }}\r
      </button>\r
    </form>\r
    <p class="auth-switch">\r
      New here? <a routerLink="/register">Create an account</a>\r
    </p>\r
  </section>\r
</main>\r
`, styles: ["/* src/app/login/login.css */\n.auth-page {\n  display: flex;\n  justify-content: center;\n}\n.auth-card {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  max-width: 420px;\n  padding: 2rem;\n  width: 100%;\n}\n.auth-card h1 {\n  color: var(--ink);\n  font-size: 1.7rem;\n  margin-bottom: 1.5rem;\n}\n.auth-card label {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n  margin-bottom: 0.9rem;\n}\n.auth-card label span {\n  color: var(--muted);\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.auth-card input {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.7rem 0.8rem;\n}\n.auth-card input:focus {\n  border-color: var(--accent);\n  outline: none;\n}\n.field-error {\n  color: #c0392b;\n  font-size: 0.8rem;\n  margin: -0.5rem 0 0.9rem;\n}\n.form-error {\n  background: #fdecea;\n  border-radius: 8px;\n  color: #c0392b;\n  font-size: 0.85rem;\n  margin-bottom: 1rem;\n  padding: 0.7rem 0.85rem;\n}\n.submit-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.8rem 1rem;\n  width: 100%;\n}\n.submit-button:hover:not(:disabled) {\n  background: var(--accent);\n}\n.submit-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n/*# sourceMappingURL=login.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Login, { className: "Login", filePath: "src/app/login/login.ts", lineNumber: 16 });
})();

// src/app/register/register.ts
function Register_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1, "Please enter your name.");
    \u0275\u0275elementEnd();
  }
}
function Register_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.serverError("name"));
  }
}
function Register_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1, "Please enter a valid email address.");
    \u0275\u0275elementEnd();
  }
}
function Register_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.serverError("email"));
  }
}
function Register_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.serverError("phone"));
  }
}
function Register_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1, "Your password needs at least 8 characters.");
    \u0275\u0275elementEnd();
  }
}
function Register_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.serverError("password"));
  }
}
function Register_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1, "The two passwords do not match.");
    \u0275\u0275elementEnd();
  }
}
function Register_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorMessage());
  }
}
function passwordsMatch(group) {
  const password = group.get("password")?.value;
  const confirmation = group.get("password_confirmation")?.value;
  return password === confirmation ? null : { passwordMismatch: true };
}
var Register = class _Register {
  fb = inject(FormBuilder);
  auth = inject(AuthService);
  router = inject(Router);
  cart = inject(CartStore);
  form = this.fb.nonNullable.group({
    name: ["", [Validators.required, Validators.maxLength(255)]],
    email: ["", [Validators.required, Validators.email]],
    phone: ["", [Validators.maxLength(20)]],
    password: ["", [Validators.required, Validators.minLength(8)]],
    password_confirmation: ["", [Validators.required]]
  }, { validators: passwordsMatch });
  submitting = signal(false, ...ngDevMode ? [{ debugName: "submitting" }] : []);
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  // Messages from the API for each field, e.g. { email: ['The email has already been taken.'] }
  serverErrors = signal({}, ...ngDevMode ? [{ debugName: "serverErrors" }] : []);
  ngOnInit() {
    if (this.auth.isLoggedIn()) {
      this.router.navigateByUrl("/");
    }
  }
  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.errorMessage.set("");
    this.serverErrors.set({});
    const _a = this.form.getRawValue(), { phone } = _a, rest = __objRest(_a, ["phone"]);
    const payload = phone.trim() ? __spreadProps(__spreadValues({}, rest), { phone: phone.trim() }) : rest;
    this.auth.register(payload).subscribe({
      next: () => {
        this.cart.syncAfterSignIn().subscribe({
          next: (result) => {
            showMergeNotice(result);
            this.finishSignIn();
          },
          error: () => {
            showToast("warning", "Account created, but your cart could not be merged. Please try again.");
            this.cart.refresh().subscribe();
            this.finishSignIn();
          }
        });
      },
      error: (err) => {
        this.submitting.set(false);
        if (err.status === 422 && err.error?.errors) {
          this.serverErrors.set(err.error.errors);
        } else if (err.status === 0) {
          this.errorMessage.set("Cannot reach the server. Please try again later.");
        } else {
          this.errorMessage.set("Something went wrong. Please try again.");
        }
      }
    });
  }
  finishSignIn() {
    this.submitting.set(false);
    this.router.navigateByUrl("/");
  }
  // First API message for a field, or an empty text
  serverError(field) {
    return this.serverErrors()[field]?.[0] ?? "";
  }
  static \u0275fac = function Register_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Register)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Register, selectors: [["app-register"]], decls: 42, vars: 12, consts: [[1, "auth-page", "container", "py-4", "py-lg-5"], [1, "auth-card"], [1, "eyebrow"], ["novalidate", "", 3, "ngSubmit", "formGroup"], ["type", "text", "formControlName", "name", "autocomplete", "name"], [1, "field-error"], ["type", "email", "formControlName", "email", "autocomplete", "email", "placeholder", "you@example.com"], ["type", "tel", "formControlName", "phone", "autocomplete", "tel", "placeholder", "012 345 678"], ["type", "password", "formControlName", "password", "autocomplete", "new-password"], ["type", "password", "formControlName", "password_confirmation", "autocomplete", "new-password"], ["role", "alert", 1, "form-error"], ["type", "submit", 1, "submit-button", 3, "disabled"], [1, "auth-switch"], ["routerLink", "/login"]], template: function Register_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "main", 0)(1, "section", 1)(2, "p", 2);
      \u0275\u0275text(3, "Join Scott.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "h1");
      \u0275\u0275text(5, "Create your account");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "form", 3);
      \u0275\u0275listener("ngSubmit", function Register_Template_form_ngSubmit_6_listener() {
        return ctx.submit();
      });
      \u0275\u0275elementStart(7, "label")(8, "span");
      \u0275\u0275text(9, "Full name");
      \u0275\u0275elementEnd();
      \u0275\u0275element(10, "input", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(11, Register_Conditional_11_Template, 2, 0, "p", 5);
      \u0275\u0275conditionalCreate(12, Register_Conditional_12_Template, 2, 1, "p", 5);
      \u0275\u0275elementStart(13, "label")(14, "span");
      \u0275\u0275text(15, "Email");
      \u0275\u0275elementEnd();
      \u0275\u0275element(16, "input", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(17, Register_Conditional_17_Template, 2, 0, "p", 5);
      \u0275\u0275conditionalCreate(18, Register_Conditional_18_Template, 2, 1, "p", 5);
      \u0275\u0275elementStart(19, "label")(20, "span");
      \u0275\u0275text(21, "Phone (optional)");
      \u0275\u0275elementEnd();
      \u0275\u0275element(22, "input", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(23, Register_Conditional_23_Template, 2, 1, "p", 5);
      \u0275\u0275elementStart(24, "label")(25, "span");
      \u0275\u0275text(26, "Password");
      \u0275\u0275elementEnd();
      \u0275\u0275element(27, "input", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(28, Register_Conditional_28_Template, 2, 0, "p", 5);
      \u0275\u0275conditionalCreate(29, Register_Conditional_29_Template, 2, 1, "p", 5);
      \u0275\u0275elementStart(30, "label")(31, "span");
      \u0275\u0275text(32, "Confirm password");
      \u0275\u0275elementEnd();
      \u0275\u0275element(33, "input", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(34, Register_Conditional_34_Template, 2, 0, "p", 5);
      \u0275\u0275conditionalCreate(35, Register_Conditional_35_Template, 2, 1, "p", 10);
      \u0275\u0275elementStart(36, "button", 11);
      \u0275\u0275text(37);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(38, "p", 12);
      \u0275\u0275text(39, "Already have an account? ");
      \u0275\u0275elementStart(40, "a", 13);
      \u0275\u0275text(41, "Sign in");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275property("formGroup", ctx.form);
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.form.controls.name.touched && ctx.form.controls.name.invalid ? 11 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.serverError("name") ? 12 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.form.controls.email.touched && ctx.form.controls.email.invalid ? 17 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.serverError("email") ? 18 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.serverError("phone") ? 23 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.form.controls.password.touched && ctx.form.controls.password.invalid ? 28 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.serverError("password") ? 29 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.form.controls.password_confirmation.touched && ctx.form.hasError("passwordMismatch") ? 34 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.errorMessage() ? 35 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.submitting());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.submitting() ? "Creating account..." : "Create account", " ");
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], styles: ["\n\n.auth-page[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n}\n.auth-card[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  max-width: 420px;\n  padding: 2rem;\n  width: 100%;\n}\n.auth-card[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.7rem;\n  margin-bottom: 1.5rem;\n}\n.auth-card[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n  margin-bottom: 0.9rem;\n}\n.auth-card[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.auth-card[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.7rem 0.8rem;\n}\n.auth-card[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n  outline: none;\n}\n.field-error[_ngcontent-%COMP%] {\n  color: #c0392b;\n  font-size: 0.8rem;\n  margin: -0.5rem 0 0.9rem;\n}\n.form-error[_ngcontent-%COMP%] {\n  background: #fdecea;\n  border-radius: 8px;\n  color: #c0392b;\n  font-size: 0.85rem;\n  margin-bottom: 1rem;\n  padding: 0.7rem 0.85rem;\n}\n.submit-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.8rem 1rem;\n  width: 100%;\n}\n.submit-button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent);\n}\n.submit-button[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.auth-switch[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.85rem;\n  margin: 1.25rem 0 0;\n  text-align: center;\n}\n.auth-switch[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-weight: 700;\n}\n/*# sourceMappingURL=register.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Register, [{
    type: Component,
    args: [{ selector: "app-register", imports: [ReactiveFormsModule, RouterLink], template: `<main class="auth-page container py-4 py-lg-5">\r
  <section class="auth-card">\r
    <p class="eyebrow">Join Scott.</p>\r
    <h1>Create your account</h1>\r
\r
    <form [formGroup]="form" (ngSubmit)="submit()" novalidate>\r
      <label>\r
        <span>Full name</span>\r
        <input type="text" formControlName="name" autocomplete="name" />\r
      </label>\r
      @if (form.controls.name.touched && form.controls.name.invalid) {\r
        <p class="field-error">Please enter your name.</p>\r
      }\r
      @if (serverError('name')) {\r
        <p class="field-error">{{ serverError('name') }}</p>\r
      }\r
\r
      <label>\r
        <span>Email</span>\r
        <input type="email" formControlName="email" autocomplete="email" placeholder="you@example.com" />\r
      </label>\r
      @if (form.controls.email.touched && form.controls.email.invalid) {\r
        <p class="field-error">Please enter a valid email address.</p>\r
      }\r
      @if (serverError('email')) {\r
        <p class="field-error">{{ serverError('email') }}</p>\r
      }\r
\r
      <label>\r
        <span>Phone (optional)</span>\r
        <input type="tel" formControlName="phone" autocomplete="tel" placeholder="012 345 678" />\r
      </label>\r
      @if (serverError('phone')) {\r
        <p class="field-error">{{ serverError('phone') }}</p>\r
      }\r
\r
      <label>\r
        <span>Password</span>\r
        <input type="password" formControlName="password" autocomplete="new-password" />\r
      </label>\r
      @if (form.controls.password.touched && form.controls.password.invalid) {\r
        <p class="field-error">Your password needs at least 8 characters.</p>\r
      }\r
      @if (serverError('password')) {\r
        <p class="field-error">{{ serverError('password') }}</p>\r
      }\r
\r
      <label>\r
        <span>Confirm password</span>\r
        <input type="password" formControlName="password_confirmation" autocomplete="new-password" />\r
      </label>\r
      @if (form.controls.password_confirmation.touched && form.hasError('passwordMismatch')) {\r
        <p class="field-error">The two passwords do not match.</p>\r
      }\r
\r
      @if (errorMessage()) {\r
        <p class="form-error" role="alert">{{ errorMessage() }}</p>\r
      }\r
\r
      <button type="submit" class="submit-button" [disabled]="submitting()">\r
        {{ submitting() ? 'Creating account...' : 'Create account' }}\r
      </button>\r
    </form>\r
\r
    <p class="auth-switch">Already have an account? <a routerLink="/login">Sign in</a></p>\r
  </section>\r
</main>`, styles: ["/* src/app/register/register.css */\n.auth-page {\n  display: flex;\n  justify-content: center;\n}\n.auth-card {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  max-width: 420px;\n  padding: 2rem;\n  width: 100%;\n}\n.auth-card h1 {\n  color: var(--ink);\n  font-size: 1.7rem;\n  margin-bottom: 1.5rem;\n}\n.auth-card label {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n  margin-bottom: 0.9rem;\n}\n.auth-card label span {\n  color: var(--muted);\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.auth-card input {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.7rem 0.8rem;\n}\n.auth-card input:focus {\n  border-color: var(--accent);\n  outline: none;\n}\n.field-error {\n  color: #c0392b;\n  font-size: 0.8rem;\n  margin: -0.5rem 0 0.9rem;\n}\n.form-error {\n  background: #fdecea;\n  border-radius: 8px;\n  color: #c0392b;\n  font-size: 0.85rem;\n  margin-bottom: 1rem;\n  padding: 0.7rem 0.85rem;\n}\n.submit-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.8rem 1rem;\n  width: 100%;\n}\n.submit-button:hover:not(:disabled) {\n  background: var(--accent);\n}\n.submit-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.auth-switch {\n  color: var(--muted);\n  font-size: 0.85rem;\n  margin: 1.25rem 0 0;\n  text-align: center;\n}\n.auth-switch a {\n  color: var(--accent);\n  font-weight: 700;\n}\n/*# sourceMappingURL=register.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Register, { className: "Register", filePath: "src/app/register/register.ts", lineNumber: 29 });
})();

// src/app/addresses/addresses.ts
var import_sweetalert24 = __toESM(require_sweetalert2_all());

// src/app/services/address.service.ts
var AddressService = class _AddressService {
  http = inject(HttpClient);
  apiUrl = environment.apiUrl;
  // GET /addresses (the default address comes first)
  list() {
    return this.http.get(`${this.apiUrl}/addresses`).pipe(map((response) => response.data));
  }
  // POST /addresses
  create(input2) {
    return this.http.post(`${this.apiUrl}/addresses`, input2).pipe(map((response) => response.data));
  }
  // PATCH /addresses/{id} (only the fields you send are changed)
  update(id, input2) {
    return this.http.patch(`${this.apiUrl}/addresses/${id}`, input2).pipe(map((response) => response.data));
  }
  // PATCH /addresses/{id}/default (returns the whole updated list)
  setDefault(id) {
    return this.http.patch(`${this.apiUrl}/addresses/${id}/default`, {}).pipe(map((response) => response.data));
  }
  // DELETE /addresses/{id}
  remove(id) {
    return this.http.delete(`${this.apiUrl}/addresses/${id}`);
  }
  static \u0275fac = function AddressService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AddressService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AddressService, factory: _AddressService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AddressService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/services/delivery.service.ts
var DeliveryService = class _DeliveryService {
  http = inject(HttpClient);
  apiUrl = environment.apiUrl;
  // GET /delivery/zones (public): the zones we deliver to, with their fees
  getZones() {
    return this.http.get(`${this.apiUrl}/delivery/zones`).pipe(map((response) => response.data));
  }
  // The provinces we deliver to, for the address form's dropdown (Phnom Penh first)
  getProvinces() {
    return this.getZones().pipe(map((zones) => {
      const provinces = zones.flatMap((zone) => zone.provinces ?? []);
      return [...new Set(provinces)].sort((a, b) => {
        if (a === "Phnom Penh")
          return -1;
        if (b === "Phnom Penh")
          return 1;
        return a.localeCompare(b);
      });
    }));
  }
  // GET /delivery/quote?address_id=1&coupon_code=WELCOME10 (needs a login).
  // The server works out the discount, the fee and the total from the saved cart, never from the browser.
  getQuote(addressId, couponCode = null) {
    let params = new HttpParams().set("address_id", addressId);
    if (couponCode) {
      params = params.set("coupon_code", couponCode);
    }
    return this.http.get(`${this.apiUrl}/delivery/quote`, { params }).pipe(map((response) => response.data));
  }
  static \u0275fac = function DeliveryService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DeliveryService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DeliveryService, factory: _DeliveryService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DeliveryService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/addresses/addresses.ts
var _forTrack06 = ($index, $item) => $item.id;
function Addresses_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("You have reached the limit of ", ctx_r0.maxAddresses, " addresses. Delete one to add another.");
  }
}
function Addresses_Conditional_16_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 17);
    \u0275\u0275text(1, "Please give this address a label.");
    \u0275\u0275elementEnd();
  }
}
function Addresses_Conditional_16_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.serverError("label"));
  }
}
function Addresses_Conditional_16_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 17);
    \u0275\u0275text(1, "Please enter the recipient's name.");
    \u0275\u0275elementEnd();
  }
}
function Addresses_Conditional_16_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.serverError("recipient_name"));
  }
}
function Addresses_Conditional_16_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 17);
    \u0275\u0275text(1, "Please enter a valid phone number, for example 012 345 678.");
    \u0275\u0275elementEnd();
  }
}
function Addresses_Conditional_16_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.serverError("phone"));
  }
}
function Addresses_Conditional_16_For_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const province_r3 = ctx.$implicit;
    \u0275\u0275property("value", province_r3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(province_r3);
  }
}
function Addresses_Conditional_16_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 17);
    \u0275\u0275text(1, "Please choose a province.");
    \u0275\u0275elementEnd();
  }
}
function Addresses_Conditional_16_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.serverError("province"));
  }
}
function Addresses_Conditional_16_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.serverError("district"));
  }
}
function Addresses_Conditional_16_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 17);
    \u0275\u0275text(1, "Please enter the street address.");
    \u0275\u0275elementEnd();
  }
}
function Addresses_Conditional_16_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.serverError("address_line"));
  }
}
function Addresses_Conditional_16_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 26);
    \u0275\u0275element(1, "input", 31);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Use as my default address");
    \u0275\u0275elementEnd()();
  }
}
function Addresses_Conditional_16_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.formError());
  }
}
function Addresses_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 9)(1, "h2");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "form", 14);
    \u0275\u0275listener("ngSubmit", function Addresses_Conditional_16_Template_form_ngSubmit_3_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.save());
    });
    \u0275\u0275elementStart(4, "div", 15)(5, "label")(6, "span");
    \u0275\u0275text(7, "Label");
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "input", 16);
    \u0275\u0275conditionalCreate(9, Addresses_Conditional_16_Conditional_9_Template, 2, 0, "small", 17);
    \u0275\u0275conditionalCreate(10, Addresses_Conditional_16_Conditional_10_Template, 2, 1, "small", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "label")(12, "span");
    \u0275\u0275text(13, "Recipient name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 18);
    \u0275\u0275conditionalCreate(15, Addresses_Conditional_16_Conditional_15_Template, 2, 0, "small", 17);
    \u0275\u0275conditionalCreate(16, Addresses_Conditional_16_Conditional_16_Template, 2, 1, "small", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "label")(18, "span");
    \u0275\u0275text(19, "Phone");
    \u0275\u0275elementEnd();
    \u0275\u0275element(20, "input", 19);
    \u0275\u0275conditionalCreate(21, Addresses_Conditional_16_Conditional_21_Template, 2, 0, "small", 17);
    \u0275\u0275conditionalCreate(22, Addresses_Conditional_16_Conditional_22_Template, 2, 1, "small", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "label")(24, "span");
    \u0275\u0275text(25, "Province");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "select", 20)(27, "option", 21);
    \u0275\u0275text(28, "Choose a province");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(29, Addresses_Conditional_16_For_30_Template, 2, 2, "option", 22, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(31, Addresses_Conditional_16_Conditional_31_Template, 2, 0, "small", 17);
    \u0275\u0275conditionalCreate(32, Addresses_Conditional_16_Conditional_32_Template, 2, 1, "small", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "label")(34, "span");
    \u0275\u0275text(35, "District (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(36, "input", 23);
    \u0275\u0275conditionalCreate(37, Addresses_Conditional_16_Conditional_37_Template, 2, 1, "small", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "label", 24)(39, "span");
    \u0275\u0275text(40, "Street, house number and landmarks");
    \u0275\u0275elementEnd();
    \u0275\u0275element(41, "textarea", 25);
    \u0275\u0275conditionalCreate(42, Addresses_Conditional_16_Conditional_42_Template, 2, 0, "small", 17);
    \u0275\u0275conditionalCreate(43, Addresses_Conditional_16_Conditional_43_Template, 2, 1, "small", 17);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(44, Addresses_Conditional_16_Conditional_44_Template, 4, 0, "label", 26);
    \u0275\u0275conditionalCreate(45, Addresses_Conditional_16_Conditional_45_Template, 2, 1, "p", 27);
    \u0275\u0275elementStart(46, "div", 28)(47, "button", 29);
    \u0275\u0275text(48);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "button", 30);
    \u0275\u0275listener("click", function Addresses_Conditional_16_Template_button_click_49_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeForm());
    });
    \u0275\u0275text(50, " Cancel ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.editingId() === null ? "New address" : "Edit address");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r0.form);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r0.form.controls.label.touched && ctx_r0.form.controls.label.invalid ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.serverError("label") ? 10 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.form.controls.recipient_name.touched && ctx_r0.form.controls.recipient_name.invalid ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.serverError("recipient_name") ? 16 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.form.controls.phone.touched && ctx_r0.form.controls.phone.invalid ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.serverError("phone") ? 22 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275repeater(ctx_r0.provinces());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form.controls.province.touched && ctx_r0.form.controls.province.invalid ? 31 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.serverError("province") ? 32 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.serverError("district") ? 37 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.form.controls.address_line.touched && ctx_r0.form.controls.address_line.invalid ? 42 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.serverError("address_line") ? 43 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.editingTheDefault() && ctx_r0.addresses().length > 0 ? 44 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.formError() ? 45 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.saving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.saving() ? "Saving..." : "Save address", " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.saving());
  }
}
function Addresses_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 10);
    \u0275\u0275text(1, "Loading your addresses...");
    \u0275\u0275elementEnd();
  }
}
function Addresses_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.loadError());
  }
}
function Addresses_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 12)(1, "div", 32);
    \u0275\u0275element(2, "i", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2");
    \u0275\u0275text(4, "No addresses yet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Add your first address to speed up checkout.");
    \u0275\u0275elementEnd()();
  }
}
function Addresses_Conditional_20_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 36);
    \u0275\u0275text(1, "Default");
    \u0275\u0275elementEnd();
  }
}
function Addresses_Conditional_20_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const address_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", address_r5.district, ", ");
  }
}
function Addresses_Conditional_20_For_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 41);
    \u0275\u0275listener("click", function Addresses_Conditional_20_For_2_Conditional_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const address_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.setDefault(address_r5));
    });
    \u0275\u0275text(1, "Set as default");
    \u0275\u0275elementEnd();
  }
}
function Addresses_Conditional_20_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 34)(1, "div", 35)(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, Addresses_Conditional_20_For_2_Conditional_4_Template, 2, 0, "span", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 37);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 38);
    \u0275\u0275text(8);
    \u0275\u0275element(9, "br");
    \u0275\u0275conditionalCreate(10, Addresses_Conditional_20_For_2_Conditional_10_Template, 1, 1);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 39);
    \u0275\u0275conditionalCreate(13, Addresses_Conditional_20_For_2_Conditional_13_Template, 2, 0, "button", 40);
    \u0275\u0275elementStart(14, "button", 41);
    \u0275\u0275listener("click", function Addresses_Conditional_20_For_2_Template_button_click_14_listener() {
      const address_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openEdit(address_r5));
    });
    \u0275\u0275text(15, "Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 42);
    \u0275\u0275listener("click", function Addresses_Conditional_20_For_2_Template_button_click_16_listener() {
      const address_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.remove(address_r5));
    });
    \u0275\u0275text(17, "Delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const address_r5 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(address_r5.label);
    \u0275\u0275advance();
    \u0275\u0275conditional(address_r5.is_default ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", address_r5.recipient_name, " \xB7 ", address_r5.phone);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", address_r5.address_line);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(address_r5.district ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", address_r5.province, " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!address_r5.is_default ? 13 : -1);
  }
}
function Addresses_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275repeaterCreate(1, Addresses_Conditional_20_For_2_Template, 18, 8, "article", 34, _forTrack06);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.addresses());
  }
}
var Addresses = class _Addresses {
  fb = inject(FormBuilder);
  addressService = inject(AddressService);
  deliveryService = inject(DeliveryService);
  location = inject(Location);
  router = inject(Router);
  // The most addresses one customer can save (same limit as the API)
  maxAddresses = 10;
  // Signals: the template updates automatically when they change
  addresses = signal([], ...ngDevMode ? [{ debugName: "addresses" }] : []);
  provinces = signal([], ...ngDevMode ? [{ debugName: "provinces" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  loadError = signal("", ...ngDevMode ? [{ debugName: "loadError" }] : []);
  showForm = signal(false, ...ngDevMode ? [{ debugName: "showForm" }] : []);
  editingId = signal(null, ...ngDevMode ? [{ debugName: "editingId" }] : []);
  // null = adding a new address
  saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : []);
  formError = signal("", ...ngDevMode ? [{ debugName: "formError" }] : []);
  serverErrors = signal({}, ...ngDevMode ? [{ debugName: "serverErrors" }] : []);
  // The form and its rules (checked in the browser before anything is sent)
  form = this.fb.nonNullable.group({
    label: ["", [Validators.required, Validators.maxLength(50)]],
    recipient_name: ["", [Validators.required, Validators.maxLength(255)]],
    phone: [
      "",
      [Validators.required, Validators.pattern(/^\+?[0-9 \-]{8,20}$/)]
    ],
    province: ["", [Validators.required]],
    district: ["", [Validators.maxLength(255)]],
    address_line: ["", [Validators.required, Validators.maxLength(500)]],
    is_default: [false]
  });
  ngOnInit() {
    this.loadAddresses();
    this.deliveryService.getProvinces().subscribe({
      next: (provinces) => this.provinces.set(provinces),
      error: (err) => console.error("Error loading provinces:", err)
    });
  }
  goBack() {
    const navigationId = history.state?.navigationId;
    if (typeof navigationId === "number" && navigationId > 1) {
      this.location.back();
      return;
    }
    this.router.navigateByUrl("/account");
  }
  loadAddresses() {
    this.loading.set(true);
    this.loadError.set("");
    this.addressService.list().pipe(finalize(() => this.loading.set(false))).subscribe({
      next: (addresses) => this.addresses.set(addresses),
      error: (err) => this.loadError.set(apiErrorMessage(err))
    });
  }
  // Open the empty form
  openAdd() {
    this.editingId.set(null);
    this.form.reset({
      label: "",
      recipient_name: "",
      phone: "",
      province: "",
      district: "",
      address_line: "",
      is_default: false
    });
    this.clearErrors();
    this.showForm.set(true);
  }
  // Open the form filled with an existing address
  openEdit(address) {
    if (!this.provinces().includes(address.province)) {
      this.provinces.update((list) => [...list, address.province]);
    }
    this.editingId.set(address.id);
    this.form.reset({
      label: address.label,
      recipient_name: address.recipient_name,
      phone: address.phone,
      province: address.province,
      district: address.district ?? "",
      address_line: address.address_line,
      is_default: address.is_default
    });
    this.clearErrors();
    this.showForm.set(true);
  }
  closeForm() {
    this.showForm.set(false);
    this.editingId.set(null);
    this.clearErrors();
  }
  // True when the form is editing the address that is currently the default
  editingTheDefault() {
    const id = this.editingId();
    return id !== null && this.addresses().some((a) => a.id === id && a.is_default);
  }
  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    this.clearErrors();
    const value = this.form.getRawValue();
    const input2 = __spreadProps(__spreadValues({}, value), { district: value.district.trim() || null });
    const id = this.editingId();
    const request = id === null ? this.addressService.create(input2) : this.addressService.update(id, input2);
    request.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: () => {
        showToast("success", id === null ? "Address saved" : "Address updated");
        this.closeForm();
        this.loadAddresses();
      },
      error: (err) => this.handleSaveError(err)
    });
  }
  setDefault(address) {
    this.addressService.setDefault(address.id).subscribe({
      next: (addresses) => {
        this.addresses.set(addresses);
        showToast("success", "Default address updated");
      },
      error: (err) => showToast("error", apiErrorMessage(err))
    });
  }
  remove(address) {
    import_sweetalert24.default.fire({
      title: "Delete this address?",
      text: `${address.label}: ${address.address_line}`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, delete it"
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }
      this.addressService.remove(address.id).subscribe({
        next: () => {
          showToast("success", "Address deleted");
          this.loadAddresses();
        },
        error: (err) => showToast("error", apiErrorMessage(err))
      });
    });
  }
  // First API message for a field, or an empty text
  serverError(field) {
    return this.serverErrors()[field]?.[0] ?? "";
  }
  handleSaveError(err) {
    if (err instanceof HttpErrorResponse && err.status === 422 && err.error?.errors) {
      this.serverErrors.set(err.error.errors);
    } else {
      this.formError.set(apiErrorMessage(err));
    }
  }
  clearErrors() {
    this.formError.set("");
    this.serverErrors.set({});
  }
  static \u0275fac = function Addresses_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Addresses)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Addresses, selectors: [["app-addresses"]], decls: 21, vars: 4, consts: [[1, "addresses-page", "container", "py-4", "py-lg-5"], ["type", "button", 1, "back-button", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-arrow-left"], [1, "addresses-heading"], [1, "eyebrow"], [1, "addresses-subtitle"], ["type", "button", 1, "primary-button", 3, "click", "disabled"], [1, "bi", "bi-plus-lg"], [1, "limit-note"], [1, "address-form-card"], [1, "text-center", "py-5"], [1, "text-center", "py-5", "text-danger"], [1, "empty-addresses"], [1, "address-list"], ["novalidate", "", 3, "ngSubmit", "formGroup"], [1, "form-grid"], ["type", "text", "formControlName", "label", "placeholder", "Home, Office..."], [1, "field-error"], ["type", "text", "formControlName", "recipient_name", "autocomplete", "name"], ["type", "tel", "formControlName", "phone", "autocomplete", "tel", "placeholder", "012 345 678"], ["formControlName", "province"], ["value", "", "disabled", ""], [3, "value"], ["type", "text", "formControlName", "district"], [1, "full-row"], ["formControlName", "address_line", "rows", "2"], [1, "check-row"], ["role", "alert", 1, "form-error"], [1, "form-actions"], ["type", "submit", 1, "primary-button", 3, "disabled"], ["type", "button", 1, "ghost-button", 3, "click", "disabled"], ["type", "checkbox", "formControlName", "is_default"], [1, "empty-icon"], [1, "bi", "bi-geo-alt"], [1, "address-card"], [1, "address-top"], [1, "default-badge"], [1, "address-name"], [1, "address-text"], [1, "address-actions"], ["type", "button", 1, "link-button"], ["type", "button", 1, "link-button", 3, "click"], ["type", "button", 1, "link-button", "danger", 3, "click"]], template: function Addresses_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "main", 0)(1, "button", 1);
      \u0275\u0275listener("click", function Addresses_Template_button_click_1_listener() {
        return ctx.goBack();
      });
      \u0275\u0275element(2, "i", 2);
      \u0275\u0275text(3, " Back ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "div", 3)(5, "div")(6, "p", 4);
      \u0275\u0275text(7, "Your account");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "h1");
      \u0275\u0275text(9, "My addresses");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "p", 5);
      \u0275\u0275text(11, "Where should we deliver your orders?");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(12, "button", 6);
      \u0275\u0275listener("click", function Addresses_Template_button_click_12_listener() {
        return ctx.openAdd();
      });
      \u0275\u0275element(13, "i", 7);
      \u0275\u0275text(14, " Add address ");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(15, Addresses_Conditional_15_Template, 2, 1, "p", 8);
      \u0275\u0275conditionalCreate(16, Addresses_Conditional_16_Template, 51, 18, "section", 9);
      \u0275\u0275conditionalCreate(17, Addresses_Conditional_17_Template, 2, 0, "p", 10)(18, Addresses_Conditional_18_Template, 2, 1, "p", 11)(19, Addresses_Conditional_19_Template, 7, 0, "section", 12)(20, Addresses_Conditional_20_Template, 3, 0, "div", 13);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(12);
      \u0275\u0275property("disabled", ctx.addresses().length >= ctx.maxAddresses);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.addresses().length >= ctx.maxAddresses ? 15 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showForm() ? 16 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading() ? 17 : ctx.loadError() ? 18 : ctx.addresses().length === 0 && !ctx.showForm() ? 19 : 20);
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName], styles: ["\n\n.addresses-heading[_ngcontent-%COMP%] {\n  align-items: flex-end;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  justify-content: space-between;\n  margin-bottom: 1.5rem;\n}\n.addresses-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: var(--ink);\n  margin-bottom: 0.25rem;\n}\n.addresses-subtitle[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.9rem;\n  margin: 0;\n}\n.limit-note[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.8rem;\n  margin: -0.75rem 0 1.25rem;\n}\n.address-form-card[_ngcontent-%COMP%], \n.address-card[_ngcontent-%COMP%], \n.empty-addresses[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n}\n.address-form-card[_ngcontent-%COMP%] {\n  margin-bottom: 1.75rem;\n  padding: 1.5rem;\n}\n.address-form-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.15rem;\n  margin-bottom: 1.1rem;\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.form-grid[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], \n.check-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.full-row[_ngcontent-%COMP%] {\n  grid-column: 1 / -1;\n}\n.form-grid[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.form-grid[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.form-grid[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \n.form-grid[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.65rem 0.75rem;\n}\n.form-grid[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.form-grid[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus, \n.form-grid[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n  outline: none;\n}\n.check-row[_ngcontent-%COMP%] {\n  align-items: center;\n  flex-direction: row;\n  gap: 0.5rem;\n  margin: 1rem 0 0;\n}\n.check-row[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  accent-color: var(--accent);\n  height: 17px;\n  width: 17px;\n}\n.check-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 0.85rem;\n}\n.field-error[_ngcontent-%COMP%] {\n  color: #c0392b;\n  font-size: 0.78rem;\n}\n.form-error[_ngcontent-%COMP%] {\n  background: #fdecea;\n  border-radius: 8px;\n  color: #c0392b;\n  font-size: 0.85rem;\n  margin: 1rem 0 0;\n  padding: 0.7rem 0.85rem;\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  margin-top: 1.25rem;\n}\n.primary-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.7rem 1.1rem;\n}\n.primary-button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent);\n}\n.ghost-button[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.7rem 1.1rem;\n}\n.primary-button[_ngcontent-%COMP%]:disabled, \n.ghost-button[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.address-list[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1.1rem;\n  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));\n}\n.address-card[_ngcontent-%COMP%] {\n  padding: 1.25rem;\n}\n.address-top[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  gap: 0.6rem;\n  margin-bottom: 0.6rem;\n}\n.address-top[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--ink);\n}\n.default-badge[_ngcontent-%COMP%] {\n  background: #fdeee9;\n  border-radius: 999px;\n  color: var(--accent);\n  font-size: 0.65rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  padding: 0.25rem 0.6rem;\n  text-transform: uppercase;\n}\n.address-name[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 0.85rem;\n  font-weight: 700;\n  margin: 0 0 0.3rem;\n}\n.address-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.82rem;\n  margin: 0 0 1rem;\n}\n.address-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.link-button[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.78rem;\n  font-weight: 700;\n  padding: 0;\n}\n.link-button.danger[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.empty-addresses[_ngcontent-%COMP%] {\n  padding: 3rem 1.5rem;\n  text-align: center;\n}\n.empty-icon[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 2rem;\n  margin-bottom: 0.5rem;\n}\n@media (max-width: 767px) {\n  .form-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=addresses.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Addresses, [{
    type: Component,
    args: [{ selector: "app-addresses", imports: [ReactiveFormsModule], template: `<main class="addresses-page container py-4 py-lg-5">\r
  <button type="button" class="back-button" (click)="goBack()">\r
    <i class="bi bi-arrow-left" aria-hidden="true"></i>\r
    Back\r
  </button>\r
\r
  <div class="addresses-heading">\r
    <div>\r
      <p class="eyebrow">Your account</p>\r
      <h1>My addresses</h1>\r
      <p class="addresses-subtitle">Where should we deliver your orders?</p>\r
    </div>\r
    <button\r
      type="button"\r
      class="primary-button"\r
      (click)="openAdd()"\r
      [disabled]="addresses().length >= maxAddresses"\r
    >\r
      <i class="bi bi-plus-lg"></i> Add address\r
    </button>\r
  </div>\r
\r
  @if (addresses().length >= maxAddresses) {\r
    <p class="limit-note">You have reached the limit of {{ maxAddresses }} addresses. Delete one to add another.</p>\r
  }\r
\r
  @if (showForm()) {\r
    <section class="address-form-card">\r
      <h2>{{ editingId() === null ? 'New address' : 'Edit address' }}</h2>\r
\r
      <form [formGroup]="form" (ngSubmit)="save()" novalidate>\r
        <div class="form-grid">\r
          <label>\r
            <span>Label</span>\r
            <input type="text" formControlName="label" placeholder="Home, Office..." />\r
            @if (form.controls.label.touched && form.controls.label.invalid) {\r
              <small class="field-error">Please give this address a label.</small>\r
            }\r
            @if (serverError('label')) {\r
              <small class="field-error">{{ serverError('label') }}</small>\r
            }\r
          </label>\r
\r
          <label>\r
            <span>Recipient name</span>\r
            <input type="text" formControlName="recipient_name" autocomplete="name" />\r
            @if (form.controls.recipient_name.touched && form.controls.recipient_name.invalid) {\r
              <small class="field-error">Please enter the recipient's name.</small>\r
            }\r
            @if (serverError('recipient_name')) {\r
              <small class="field-error">{{ serverError('recipient_name') }}</small>\r
            }\r
          </label>\r
\r
          <label>\r
            <span>Phone</span>\r
            <input type="tel" formControlName="phone" autocomplete="tel" placeholder="012 345 678" />\r
            @if (form.controls.phone.touched && form.controls.phone.invalid) {\r
              <small class="field-error">Please enter a valid phone number, for example 012 345 678.</small>\r
            }\r
            @if (serverError('phone')) {\r
              <small class="field-error">{{ serverError('phone') }}</small>\r
            }\r
          </label>\r
\r
          <label>\r
            <span>Province</span>\r
            <select formControlName="province">\r
              <option value="" disabled>Choose a province</option>\r
              @for (province of provinces(); track province) {\r
                <option [value]="province">{{ province }}</option>\r
              }\r
            </select>\r
            @if (form.controls.province.touched && form.controls.province.invalid) {\r
              <small class="field-error">Please choose a province.</small>\r
            }\r
            @if (serverError('province')) {\r
              <small class="field-error">{{ serverError('province') }}</small>\r
            }\r
          </label>\r
\r
          <label>\r
            <span>District (optional)</span>\r
            <input type="text" formControlName="district" />\r
            @if (serverError('district')) {\r
              <small class="field-error">{{ serverError('district') }}</small>\r
            }\r
          </label>\r
\r
          <label class="full-row">\r
            <span>Street, house number and landmarks</span>\r
            <textarea formControlName="address_line" rows="2"></textarea>\r
            @if (form.controls.address_line.touched && form.controls.address_line.invalid) {\r
              <small class="field-error">Please enter the street address.</small>\r
            }\r
            @if (serverError('address_line')) {\r
              <small class="field-error">{{ serverError('address_line') }}</small>\r
            }\r
          </label>\r
        </div>\r
\r
        <!-- A default address cannot be switched off: choose another one as the default instead -->\r
        @if (!editingTheDefault() && addresses().length > 0) {\r
          <label class="check-row">\r
            <input type="checkbox" formControlName="is_default" />\r
            <span>Use as my default address</span>\r
          </label>\r
        }\r
\r
        @if (formError()) {\r
          <p class="form-error" role="alert">{{ formError() }}</p>\r
        }\r
\r
        <div class="form-actions">\r
          <button type="submit" class="primary-button" [disabled]="saving()">\r
            {{ saving() ? 'Saving...' : 'Save address' }}\r
          </button>\r
          <button type="button" class="ghost-button" (click)="closeForm()" [disabled]="saving()">\r
            Cancel\r
          </button>\r
        </div>\r
      </form>\r
    </section>\r
  }\r
\r
  @if (loading()) {\r
    <p class="text-center py-5">Loading your addresses...</p>\r
  } @else if (loadError()) {\r
    <p class="text-center py-5 text-danger">{{ loadError() }}</p>\r
  } @else if (addresses().length === 0 && !showForm()) {\r
    <section class="empty-addresses">\r
      <div class="empty-icon"><i class="bi bi-geo-alt"></i></div>\r
      <h2>No addresses yet</h2>\r
      <p>Add your first address to speed up checkout.</p>\r
    </section>\r
  } @else {\r
    <div class="address-list">\r
      @for (address of addresses(); track address.id) {\r
        <article class="address-card">\r
          <div class="address-top">\r
            <strong>{{ address.label }}</strong>\r
            @if (address.is_default) {\r
              <span class="default-badge">Default</span>\r
            }\r
          </div>\r
\r
          <p class="address-name">{{ address.recipient_name }} \xB7 {{ address.phone }}</p>\r
          <p class="address-text">\r
            {{ address.address_line }}<br />\r
            @if (address.district) { {{ address.district }}, }{{ address.province }}\r
          </p>\r
\r
          <div class="address-actions">\r
            @if (!address.is_default) {\r
              <button type="button" class="link-button" (click)="setDefault(address)">Set as default</button>\r
            }\r
            <button type="button" class="link-button" (click)="openEdit(address)">Edit</button>\r
            <button type="button" class="link-button danger" (click)="remove(address)">Delete</button>\r
          </div>\r
        </article>\r
      }\r
    </div>\r
  }\r
</main>`, styles: ["/* src/app/addresses/addresses.css */\n.addresses-heading {\n  align-items: flex-end;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  justify-content: space-between;\n  margin-bottom: 1.5rem;\n}\n.addresses-heading h1 {\n  color: var(--ink);\n  margin-bottom: 0.25rem;\n}\n.addresses-subtitle {\n  color: var(--muted);\n  font-size: 0.9rem;\n  margin: 0;\n}\n.limit-note {\n  color: var(--muted);\n  font-size: 0.8rem;\n  margin: -0.75rem 0 1.25rem;\n}\n.address-form-card,\n.address-card,\n.empty-addresses {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n}\n.address-form-card {\n  margin-bottom: 1.75rem;\n  padding: 1.5rem;\n}\n.address-form-card h2 {\n  color: var(--ink);\n  font-size: 1.15rem;\n  margin-bottom: 1.1rem;\n}\n.form-grid {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.form-grid label,\n.check-row {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.full-row {\n  grid-column: 1 / -1;\n}\n.form-grid label span {\n  color: var(--muted);\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.form-grid input,\n.form-grid select,\n.form-grid textarea {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.65rem 0.75rem;\n}\n.form-grid input:focus,\n.form-grid select:focus,\n.form-grid textarea:focus {\n  border-color: var(--accent);\n  outline: none;\n}\n.check-row {\n  align-items: center;\n  flex-direction: row;\n  gap: 0.5rem;\n  margin: 1rem 0 0;\n}\n.check-row input {\n  accent-color: var(--accent);\n  height: 17px;\n  width: 17px;\n}\n.check-row span {\n  color: var(--ink);\n  font-size: 0.85rem;\n}\n.field-error {\n  color: #c0392b;\n  font-size: 0.78rem;\n}\n.form-error {\n  background: #fdecea;\n  border-radius: 8px;\n  color: #c0392b;\n  font-size: 0.85rem;\n  margin: 1rem 0 0;\n  padding: 0.7rem 0.85rem;\n}\n.form-actions {\n  display: flex;\n  gap: 0.75rem;\n  margin-top: 1.25rem;\n}\n.primary-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.7rem 1.1rem;\n}\n.primary-button:hover:not(:disabled) {\n  background: var(--accent);\n}\n.ghost-button {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.7rem 1.1rem;\n}\n.primary-button:disabled,\n.ghost-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.address-list {\n  display: grid;\n  gap: 1.1rem;\n  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));\n}\n.address-card {\n  padding: 1.25rem;\n}\n.address-top {\n  align-items: center;\n  display: flex;\n  gap: 0.6rem;\n  margin-bottom: 0.6rem;\n}\n.address-top strong {\n  color: var(--ink);\n}\n.default-badge {\n  background: #fdeee9;\n  border-radius: 999px;\n  color: var(--accent);\n  font-size: 0.65rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  padding: 0.25rem 0.6rem;\n  text-transform: uppercase;\n}\n.address-name {\n  color: var(--ink);\n  font-size: 0.85rem;\n  font-weight: 700;\n  margin: 0 0 0.3rem;\n}\n.address-text {\n  color: var(--muted);\n  font-size: 0.82rem;\n  margin: 0 0 1rem;\n}\n.address-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.link-button {\n  background: none;\n  border: 0;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.78rem;\n  font-weight: 700;\n  padding: 0;\n}\n.link-button.danger {\n  color: #c0392b;\n}\n.empty-addresses {\n  padding: 3rem 1.5rem;\n  text-align: center;\n}\n.empty-icon {\n  color: var(--muted);\n  font-size: 2rem;\n  margin-bottom: 0.5rem;\n}\n@media (max-width: 767px) {\n  .form-grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=addresses.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Addresses, { className: "Addresses", filePath: "src/app/addresses/addresses.ts", lineNumber: 20 });
})();

// src/app/guards/auth.guard.ts
var authGuard = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isLoggedIn() ? true : router.createUrlTree(["/login"]);
};

// src/app/services/order.service.ts
var OrderService = class _OrderService {
  http = inject(HttpClient);
  apiUrl = environment.apiUrl;
  // A new unique key for each checkout page visit.
  // If the same key is sent twice (a double-click or a retry), the server creates only one order.
  newIdempotencyKey() {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
      return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
  }
  // POST /checkout
  checkout(request) {
    return this.http.post(`${this.apiUrl}/checkout`, request);
  }
  // GET /orders (the customer's own orders, newest first, 10 per page)
  list(page = 1) {
    const params = new HttpParams().set("page", page);
    return this.http.get(`${this.apiUrl}/orders`, {
      params
    });
  }
  // GET /orders/{id}: one order with its items, status history and payments
  get(id) {
    return this.http.get(`${this.apiUrl}/orders/${id}`).pipe(map((response) => response.data));
  }
  // POST /orders/{id}/cancel (only a pending, unpaid order)
  cancel(id) {
    return this.http.post(`${this.apiUrl}/orders/${id}/cancel`, {}).pipe(map((response) => response.data));
  }
  // POST /payments/sandbox/{reference}/simulate
  // A demo button: it works only in test mode on a developer machine.
  simulatePayment(reference) {
    return this.http.post(`${this.apiUrl}/payments/sandbox/${reference}/simulate`, {});
  }
  static \u0275fac = function OrderService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OrderService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _OrderService, factory: _OrderService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OrderService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/services/payment.service.ts
var PaymentService = class _PaymentService {
  http = inject(HttpClient);
  apiUrl = environment.apiUrl;
  // GET /payments/methods (public): which payment methods work right now
  getMethods() {
    return this.http.get(`${this.apiUrl}/payments/methods`).pipe(map((response) => response.data));
  }
  static \u0275fac = function PaymentService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PaymentService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PaymentService, factory: _PaymentService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PaymentService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/checkout/checkout.ts
var _forTrack07 = ($index, $item) => $item.value;
var _forTrack13 = ($index, $item) => $item.id;
var _forTrack2 = ($index, $item) => $item.value_id;
function Checkout_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 3);
    \u0275\u0275text(1, "Loading your checkout...");
    \u0275\u0275elementEnd();
  }
}
function Checkout_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.loadError());
  }
}
function Checkout_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 5)(1, "h2");
    \u0275\u0275text(2, "Your cart is empty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Add something to your cart before checking out.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "a", 7);
    \u0275\u0275text(6, "Explore products");
    \u0275\u0275elementEnd()();
  }
}
function Checkout_Conditional_9_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275text(1, " Some items in your cart need attention, so you can't place the order yet. ");
    \u0275\u0275elementStart(2, "a", 24);
    \u0275\u0275text(3, "Go to your cart");
    \u0275\u0275elementEnd()();
  }
}
function Checkout_Conditional_9_Conditional_3_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const message_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(message_r3);
  }
}
function Checkout_Conditional_9_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275repeaterCreate(1, Checkout_Conditional_9_Conditional_3_For_2_Template, 2, 1, "p", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.errors());
  }
}
function Checkout_Conditional_9_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 20);
    \u0275\u0275text(1, "You have no saved address yet.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "a", 25);
    \u0275\u0275text(3, "Add an address");
    \u0275\u0275elementEnd();
  }
}
function Checkout_Conditional_9_Conditional_8_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "em", 32);
    \u0275\u0275text(1, "Default");
    \u0275\u0275elementEnd();
  }
}
function Checkout_Conditional_9_Conditional_8_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const address_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", address_r5.district, ", ");
  }
}
function Checkout_Conditional_9_Conditional_8_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 29)(1, "input", 30);
    \u0275\u0275listener("change", function Checkout_Conditional_9_Conditional_8_For_2_Template_input_change_1_listener() {
      const address_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.selectAddress(address_r5.id));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 31)(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275conditionalCreate(5, Checkout_Conditional_9_Conditional_8_For_2_Conditional_5_Template, 2, 0, "em", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "small");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "small");
    \u0275\u0275text(9);
    \u0275\u0275conditionalCreate(10, Checkout_Conditional_9_Conditional_8_For_2_Conditional_10_Template, 1, 1);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const address_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("selected", ctx_r0.selectedAddressId() === address_r5.id);
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r0.selectedAddressId() === address_r5.id);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", address_r5.label, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(address_r5.is_default ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", address_r5.recipient_name, " \xB7 ", address_r5.phone);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", address_r5.address_line, ", ");
    \u0275\u0275advance();
    \u0275\u0275conditional(address_r5.district ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", address_r5.province, " ");
  }
}
function Checkout_Conditional_9_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275repeaterCreate(1, Checkout_Conditional_9_Conditional_8_For_2_Template, 12, 10, "label", 27, _forTrack13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "a", 28);
    \u0275\u0275text(4, "Manage addresses");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.addresses());
  }
}
function Checkout_Conditional_9_For_13_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "em", 34);
    \u0275\u0275text(1, "Not available");
    \u0275\u0275elementEnd();
  }
}
function Checkout_Conditional_9_For_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 29)(1, "input", 33);
    \u0275\u0275listener("change", function Checkout_Conditional_9_For_13_Template_input_change_1_listener() {
      const option_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectPayment(option_r7.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 31)(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275conditionalCreate(5, Checkout_Conditional_9_For_13_Conditional_5_Template, 2, 0, "em", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "small");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const option_r7 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r0.paymentMethod() === option_r7.value)("disabled", !ctx_r0.availableMethods().includes(option_r7.value));
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r0.paymentMethod() === option_r7.value)("disabled", !ctx_r0.availableMethods().includes(option_r7.value));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", option_r7.label, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.availableMethods().includes(option_r7.value) ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(option_r7.hint);
  }
}
function Checkout_Conditional_9_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 13);
    \u0275\u0275text(1, " Test mode: no real money is charged. You will see a sample QR code, not a real bank code. ");
    \u0275\u0275elementEnd();
  }
}
function Checkout_Conditional_9_For_23_Conditional_3_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \xB7 ");
  }
}
function Checkout_Conditional_9_For_23_Conditional_3_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275conditionalCreate(1, Checkout_Conditional_9_For_23_Conditional_3_For_2_Conditional_1_Template, 1, 0);
  }
  if (rf & 2) {
    const option_r8 = ctx.$implicit;
    const \u0275$index_138_r9 = ctx.$index;
    const \u0275$count_138_r10 = ctx.$count;
    \u0275\u0275textInterpolate2(" ", option_r8.attribute, ": ", option_r8.value);
    \u0275\u0275advance();
    \u0275\u0275conditional(!(\u0275$index_138_r9 === \u0275$count_138_r10 - 1) ? 1 : -1);
  }
}
function Checkout_Conditional_9_For_23_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 35);
    \u0275\u0275repeaterCreate(1, Checkout_Conditional_9_For_23_Conditional_3_For_2_Template, 2, 3, null, null, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx.options);
  }
}
function Checkout_Conditional_9_For_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275conditionalCreate(3, Checkout_Conditional_9_For_23_Conditional_3_Template, 3, 0, "small", 35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_12_0;
    const line_r11 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", line_r11.product.name, " \xD7 ", line_r11.quantity, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_12_0 = line_r11.variant) ? 3 : -1, tmp_12_0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 4, line_r11.line_total));
  }
}
function Checkout_Conditional_9_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18)(1, "span");
    \u0275\u0275element(2, "i", 36);
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " applied");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 37);
    \u0275\u0275listener("click", function Checkout_Conditional_9_Conditional_26_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.removeCoupon());
    });
    \u0275\u0275text(7, " Remove ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx);
  }
}
function Checkout_Conditional_9_Conditional_27_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 42);
    \u0275\u0275text(1, "Choose a delivery address first.");
    \u0275\u0275elementEnd();
  }
}
function Checkout_Conditional_9_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 38);
    \u0275\u0275text(1, "Have a coupon?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 39)(3, "input", 40);
    \u0275\u0275listener("input", function Checkout_Conditional_9_Conditional_27_Template_input_input_3_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onCouponInput($event));
    })("keydown.enter", function Checkout_Conditional_9_Conditional_27_Template_input_keydown_enter_3_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.applyCoupon());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 41);
    \u0275\u0275listener("click", function Checkout_Conditional_9_Conditional_27_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.applyCoupon());
    });
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, Checkout_Conditional_9_Conditional_27_Conditional_6_Template, 2, 0, "small", 42);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx_r0.couponInput());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.applyingCoupon() || !ctx_r0.couponInput().trim() || ctx_r0.selectedAddressId() === null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.applyingCoupon() ? "Checking..." : "Apply", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.selectedAddressId() === null ? 6 : -1);
  }
}
function Checkout_Conditional_9_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.couponError());
  }
}
function Checkout_Conditional_9_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 20);
    \u0275\u0275text(1, "Calculating delivery...");
    \u0275\u0275elementEnd();
  }
}
function Checkout_Conditional_9_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.quoteError());
  }
}
function Checkout_Conditional_9_Conditional_31_Conditional_0_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r14 = ctx;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Discount (", d_r14.code, ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("-", \u0275\u0275pipeBind1(5, 2, d_r14.amount));
  }
}
function Checkout_Conditional_9_Conditional_31_Conditional_0_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Free ");
  }
}
function Checkout_Conditional_9_Conditional_31_Conditional_0_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "currency");
  }
  if (rf & 2) {
    const q_r15 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, q_r15.delivery.fee), " ");
  }
}
function Checkout_Conditional_9_Conditional_31_Conditional_0_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 44);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currency");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const q_r15 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Add ", \u0275\u0275pipeBind1(2, 1, q_r15.delivery.amount_to_free_delivery), " more for free delivery. ");
  }
}
function Checkout_Conditional_9_Conditional_31_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "span");
    \u0275\u0275text(2, "Subtotal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, Checkout_Conditional_9_Conditional_31_Conditional_0_Conditional_6_Template, 6, 4, "div", 43);
    \u0275\u0275elementStart(7, "div", 16)(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "strong");
    \u0275\u0275conditionalCreate(11, Checkout_Conditional_9_Conditional_31_Conditional_0_Conditional_11_Template, 1, 0)(12, Checkout_Conditional_9_Conditional_31_Conditional_0_Conditional_12_Template, 2, 3);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(13, Checkout_Conditional_9_Conditional_31_Conditional_0_Conditional_13_Template, 3, 3, "p", 44);
    \u0275\u0275elementStart(14, "div", 45)(15, "span");
    \u0275\u0275text(16, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "strong");
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_5_0;
    const q_r15 = ctx;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 6, q_r15.subtotal));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_5_0 = q_r15.discount) ? 6 : -1, tmp_5_0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Delivery (", q_r15.delivery.zone, ")");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(q_r15.delivery.is_free ? 11 : 12);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(q_r15.delivery.amount_to_free_delivery !== null ? 13 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 8, q_r15.total));
  }
}
function Checkout_Conditional_9_Conditional_31_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 20);
    \u0275\u0275text(1, "Choose an address to see the delivery fee.");
    \u0275\u0275elementEnd();
  }
}
function Checkout_Conditional_9_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, Checkout_Conditional_9_Conditional_31_Conditional_0_Template, 20, 10)(1, Checkout_Conditional_9_Conditional_31_Conditional_1_Template, 2, 0, "p", 20);
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional((tmp_2_0 = ctx_r0.quote()) ? 0 : 1, tmp_2_0);
  }
}
function Checkout_Conditional_9_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " You pay in cash when your order arrives. ");
  }
}
function Checkout_Conditional_9_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " You will pay in the next step. ");
  }
}
function Checkout_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 8);
    \u0275\u0275conditionalCreate(2, Checkout_Conditional_9_Conditional_2_Template, 4, 0, "div", 9);
    \u0275\u0275conditionalCreate(3, Checkout_Conditional_9_Conditional_3_Template, 3, 0, "div", 10);
    \u0275\u0275elementStart(4, "section", 11)(5, "h2");
    \u0275\u0275text(6, "1. Delivery address");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, Checkout_Conditional_9_Conditional_7_Template, 4, 0)(8, Checkout_Conditional_9_Conditional_8_Template, 5, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "section", 11)(10, "h2");
    \u0275\u0275text(11, "2. Payment method");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(12, Checkout_Conditional_9_For_13_Template, 8, 9, "label", 12, _forTrack07);
    \u0275\u0275conditionalCreate(14, Checkout_Conditional_9_Conditional_14_Template, 2, 0, "p", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "section", 11)(16, "h2");
    \u0275\u0275text(17, "3. Note for the courier (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "textarea", 14);
    \u0275\u0275listener("input", function Checkout_Conditional_9_Template_textarea_input_18_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onNoteInput($event));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "aside", 15)(20, "h2");
    \u0275\u0275text(21, "Order summary");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(22, Checkout_Conditional_9_For_23_Template, 7, 6, "div", 16, _forTrack13);
    \u0275\u0275element(24, "hr");
    \u0275\u0275elementStart(25, "div", 17);
    \u0275\u0275conditionalCreate(26, Checkout_Conditional_9_Conditional_26_Template, 8, 1, "div", 18)(27, Checkout_Conditional_9_Conditional_27_Template, 7, 4);
    \u0275\u0275conditionalCreate(28, Checkout_Conditional_9_Conditional_28_Template, 2, 1, "small", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(29, Checkout_Conditional_9_Conditional_29_Template, 2, 0, "p", 20)(30, Checkout_Conditional_9_Conditional_30_Template, 2, 1, "p", 21)(31, Checkout_Conditional_9_Conditional_31_Template, 2, 1);
    \u0275\u0275elementStart(32, "button", 22);
    \u0275\u0275listener("click", function Checkout_Conditional_9_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.placeOrder());
    });
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "p", 23);
    \u0275\u0275conditionalCreate(35, Checkout_Conditional_9_Conditional_35_Template, 1, 0)(36, Checkout_Conditional_9_Conditional_36_Template, 1, 0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_8_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.cart.hasIssues() ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.errors().length > 0 ? 3 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r0.addresses().length === 0 ? 7 : 8);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r0.paymentOptions);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.paymentMethod() !== "cod" && ctx_r0.sandboxMode() ? 14 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r0.note());
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r0.cart.lines());
    \u0275\u0275advance(4);
    \u0275\u0275conditional((tmp_8_0 = ctx_r0.appliedCoupon()) ? 26 : 27, tmp_8_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.couponError() ? 28 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.quoteLoading() ? 29 : ctx_r0.quoteError() ? 30 : 31);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !ctx_r0.canPlaceOrder());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.placing() ? "Placing order..." : "Place order", " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.paymentMethod() === "cod" ? 35 : 36);
  }
}
var Checkout = class _Checkout {
  router = inject(Router);
  addressService = inject(AddressService);
  deliveryService = inject(DeliveryService);
  orderService = inject(OrderService);
  paymentService = inject(PaymentService);
  // The payment methods on the page. The server says which of them work right now.
  paymentOptions = [
    {
      value: "cod",
      label: "Cash on Delivery",
      hint: "Pay in cash when your order arrives."
    },
    {
      value: "khqr",
      label: "KHQR",
      hint: "Scan a QR code with your banking app."
    },
    { value: "aba", label: "ABA", hint: "Pay with ABA Mobile." },
    { value: "acleda", label: "ACLEDA", hint: "Pay with ACLEDA Mobile." }
  ];
  availableMethods = signal(["cod"], ...ngDevMode ? [{ debugName: "availableMethods" }] : []);
  sandboxMode = signal(false, ...ngDevMode ? [{ debugName: "sandboxMode" }] : []);
  paymentMethod = signal("cod", ...ngDevMode ? [{ debugName: "paymentMethod" }] : []);
  cart = inject(CartStore);
  // Signals: the template updates automatically when they change
  addresses = signal([], ...ngDevMode ? [{ debugName: "addresses" }] : []);
  selectedAddressId = signal(null, ...ngDevMode ? [{ debugName: "selectedAddressId" }] : []);
  quote = signal(null, ...ngDevMode ? [{ debugName: "quote" }] : []);
  // the discount, fee and total, worked out by the server
  quoteLoading = signal(false, ...ngDevMode ? [{ debugName: "quoteLoading" }] : []);
  quoteError = signal("", ...ngDevMode ? [{ debugName: "quoteError" }] : []);
  pageLoading = signal(true, ...ngDevMode ? [{ debugName: "pageLoading" }] : []);
  loadError = signal("", ...ngDevMode ? [{ debugName: "loadError" }] : []);
  note = signal("", ...ngDevMode ? [{ debugName: "note" }] : []);
  placing = signal(false, ...ngDevMode ? [{ debugName: "placing" }] : []);
  errors = signal([], ...ngDevMode ? [{ debugName: "errors" }] : []);
  // ---- Coupon ----
  couponInput = signal("", ...ngDevMode ? [{ debugName: "couponInput" }] : []);
  // what the customer is typing
  appliedCoupon = signal(null, ...ngDevMode ? [{ debugName: "appliedCoupon" }] : []);
  // the code the server accepted
  couponError = signal("", ...ngDevMode ? [{ debugName: "couponError" }] : []);
  applyingCoupon = signal(false, ...ngDevMode ? [{ debugName: "applyingCoupon" }] : []);
  // One key per visit of this page. If the same key is sent twice
  // (a double-click or a retry), the server creates only one order.
  idempotencyKey = this.orderService.newIdempotencyKey();
  // Used to ignore an old answer when the customer switches address quickly
  quoteRequest = 0;
  // The Place order button works only when everything is ready
  canPlaceOrder = computed(() => this.selectedAddressId() !== null && this.quote() !== null && !this.quoteLoading() && !this.applyingCoupon() && !this.cart.hasIssues() && this.cart.lines().length > 0 && !this.placing(), ...ngDevMode ? [{ debugName: "canPlaceOrder" }] : []);
  ngOnInit() {
    forkJoin({
      cart: this.cart.refresh(),
      addresses: this.addressService.list()
    }).pipe(finalize(() => this.pageLoading.set(false))).subscribe({
      next: ({ addresses }) => {
        this.addresses.set(addresses);
        const chosen = addresses.find((address) => address.is_default) ?? addresses[0];
        if (chosen) {
          this.selectAddress(chosen.id);
        }
      },
      error: (err) => this.loadError.set(apiErrorMessage(err))
    });
    this.paymentService.getMethods().subscribe({
      next: (info) => {
        this.availableMethods.set(info.methods);
        this.sandboxMode.set(info.sandbox);
      },
      // If we cannot ask, offer only cash
      error: () => this.availableMethods.set(["cod"])
    });
  }
  selectAddress(id) {
    this.selectedAddressId.set(id);
    this.loadQuote();
  }
  selectPayment(method) {
    if (this.availableMethods().includes(method)) {
      this.paymentMethod.set(method);
    }
  }
  onNoteInput(event) {
    this.note.set(event.target.value);
  }
  onCouponInput(event) {
    this.couponInput.set(event.target.value);
    this.couponError.set("");
  }
  // Ask the server to check the code. It answers with the new quote, or with a reason.
  applyCoupon() {
    const code = this.couponInput().trim();
    const addressId = this.selectedAddressId();
    if (!code || addressId === null || this.applyingCoupon()) {
      return;
    }
    this.applyingCoupon.set(true);
    this.couponError.set("");
    this.quoteRequest++;
    this.deliveryService.getQuote(addressId, code).pipe(finalize(() => this.applyingCoupon.set(false))).subscribe({
      next: (quote) => {
        this.quote.set(quote);
        this.quoteLoading.set(false);
        this.appliedCoupon.set(quote.discount?.code ?? code.toUpperCase());
        this.couponInput.set("");
        showToast("success", "Coupon applied");
      },
      error: (err) => this.couponError.set(apiErrorMessage(err))
    });
  }
  removeCoupon() {
    this.appliedCoupon.set(null);
    this.couponError.set("");
    this.loadQuote();
  }
  // Ask the server for the discount, the delivery fee and the total for the chosen address
  loadQuote() {
    const addressId = this.selectedAddressId();
    if (addressId === null || this.cart.lines().length === 0) {
      this.quote.set(null);
      return;
    }
    const requestNumber = ++this.quoteRequest;
    this.quoteLoading.set(true);
    this.quoteError.set("");
    this.quote.set(null);
    this.deliveryService.getQuote(addressId, this.appliedCoupon()).subscribe({
      next: (quote) => {
        if (requestNumber === this.quoteRequest) {
          this.quote.set(quote);
          this.quoteLoading.set(false);
        }
      },
      error: (err) => {
        if (requestNumber !== this.quoteRequest) {
          return;
        }
        if (this.appliedCoupon() && this.isCouponError(err)) {
          this.couponError.set(apiErrorMessage(err));
          this.appliedCoupon.set(null);
          this.loadQuote();
          return;
        }
        this.quoteError.set(apiErrorMessage(err));
        this.quoteLoading.set(false);
      }
    });
  }
  // True when the server refused because of the coupon (not because of the address)
  isCouponError(err) {
    return err instanceof HttpErrorResponse && !!err.error?.errors?.coupon_code;
  }
  placeOrder() {
    const addressId = this.selectedAddressId();
    if (addressId === null || !this.canPlaceOrder()) {
      return;
    }
    this.placing.set(true);
    this.errors.set([]);
    const note = this.note().trim();
    this.orderService.checkout({
      address_id: addressId,
      payment_method: this.paymentMethod(),
      customer_note: note || void 0,
      coupon_code: this.appliedCoupon() ?? void 0,
      idempotency_key: this.idempotencyKey
    }).pipe(finalize(() => this.placing.set(false))).subscribe({
      next: (response) => {
        this.cart.refresh().subscribe();
        this.router.navigate(["/orders", response.data.id], {
          queryParams: { placed: 1 }
        });
      },
      error: (err) => {
        this.errors.set(apiErrorMessages(err));
        this.cart.refresh().subscribe(() => this.loadQuote());
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }
  static \u0275fac = function Checkout_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Checkout)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Checkout, selectors: [["app-checkout"]], decls: 10, vars: 1, consts: [[1, "checkout-page", "container", "py-4", "py-lg-5"], [1, "checkout-heading"], [1, "eyebrow"], [1, "text-center", "py-5"], [1, "text-center", "py-5", "text-danger"], [1, "checkout-card", "checkout-empty"], [1, "checkout-layout"], ["routerLink", "/product-page", 1, "primary-link"], [1, "checkout-main"], [1, "notice-box"], ["role", "alert", 1, "error-box"], [1, "checkout-card"], [1, "address-option", 3, "selected", "disabled"], [1, "sandbox-note"], ["rows", "3", "maxlength", "500", "placeholder", "For example: please call before delivery", 3, "input", "value"], [1, "summary-card"], [1, "summary-line"], [1, "coupon-box"], [1, "coupon-applied"], ["role", "alert", 1, "coupon-error"], [1, "muted"], [1, "error-text"], ["type", "button", 1, "place-button", 3, "click", "disabled"], [1, "muted", "small-print"], ["routerLink", "/cart"], ["routerLink", "/account/addresses", 1, "primary-link"], [1, "address-options"], [1, "address-option", 3, "selected"], ["routerLink", "/account/addresses", 1, "small-link"], [1, "address-option"], ["type", "radio", "name", "address", 3, "change", "checked"], [1, "address-info"], [1, "default-badge"], ["type", "radio", "name", "payment", 3, "change", "checked", "disabled"], [1, "soon-badge"], [1, "variant-text"], [1, "bi", "bi-ticket-perforated"], ["type", "button", 1, "coupon-remove", 3, "click"], ["for", "coupon-code", 1, "coupon-label"], [1, "coupon-row"], ["id", "coupon-code", "type", "text", "maxlength", "40", "placeholder", "Enter your code", "autocomplete", "off", 3, "input", "keydown.enter", "value"], ["type", "button", 3, "click", "disabled"], [1, "coupon-hint"], [1, "summary-line", "discount-line"], [1, "free-hint"], [1, "summary-total"]], template: function Checkout_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "main", 0)(1, "div", 1)(2, "p", 2);
      \u0275\u0275text(3, "Almost there");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "h1");
      \u0275\u0275text(5, "Checkout");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(6, Checkout_Conditional_6_Template, 2, 0, "p", 3)(7, Checkout_Conditional_7_Template, 2, 1, "p", 4)(8, Checkout_Conditional_8_Template, 7, 0, "section", 5)(9, Checkout_Conditional_9_Template, 37, 11, "div", 6);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.pageLoading() ? 6 : ctx.loadError() ? 7 : ctx.cart.lines().length === 0 ? 8 : 9);
    }
  }, dependencies: [RouterLink, CurrencyPipe], styles: ["\n\n.checkout-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: var(--ink);\n  margin-bottom: 1.5rem;\n}\n.checkout-layout[_ngcontent-%COMP%] {\n  align-items: start;\n  display: grid;\n  gap: 1.5rem;\n  grid-template-columns: minmax(0, 1fr) 340px;\n}\n.checkout-main[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1.25rem;\n}\n.checkout-card[_ngcontent-%COMP%], \n.summary-card[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  padding: 1.4rem;\n}\n.checkout-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], \n.summary-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.05rem;\n  margin-bottom: 1rem;\n}\n.checkout-empty[_ngcontent-%COMP%] {\n  text-align: center;\n}\n.muted[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.small-print[_ngcontent-%COMP%] {\n  margin: 0.75rem 0 0;\n  text-align: center;\n}\n.address-options[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.75rem;\n  margin-bottom: 0.75rem;\n}\n.address-option[_ngcontent-%COMP%] {\n  align-items: flex-start;\n  border: 1px solid var(--line);\n  border-radius: 10px;\n  cursor: pointer;\n  display: flex;\n  gap: 0.75rem;\n  margin-bottom: 0.6rem;\n  padding: 0.85rem 1rem;\n}\n.address-option.selected[_ngcontent-%COMP%] {\n  background: #fffaf7;\n  border-color: var(--accent);\n}\n.address-option.disabled[_ngcontent-%COMP%] {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.address-option[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  accent-color: var(--accent);\n  margin-top: 0.25rem;\n}\n.address-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n}\n.address-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 0.9rem;\n}\n.address-info[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.8rem;\n}\n.default-badge[_ngcontent-%COMP%], \n.soon-badge[_ngcontent-%COMP%] {\n  background: #fdeee9;\n  border-radius: 999px;\n  color: var(--accent);\n  font-size: 0.62rem;\n  font-style: normal;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  margin-left: 0.4rem;\n  padding: 0.2rem 0.5rem;\n  text-transform: uppercase;\n}\n.soon-badge[_ngcontent-%COMP%] {\n  background: #eee;\n  color: var(--muted);\n}\n.checkout-card[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.65rem 0.75rem;\n  width: 100%;\n}\n.checkout-card[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n  outline: none;\n}\n.primary-link[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border-radius: 8px;\n  color: white;\n  display: inline-block;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.65rem 1rem;\n  text-decoration: none;\n}\n.small-link[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 0.8rem;\n  font-weight: 700;\n}\n.notice-box[_ngcontent-%COMP%], \n.error-box[_ngcontent-%COMP%] {\n  border-radius: 10px;\n  font-size: 0.85rem;\n  padding: 0.85rem 1rem;\n}\n.notice-box[_ngcontent-%COMP%] {\n  background: #fff6e5;\n  color: #8a5a00;\n}\n.error-box[_ngcontent-%COMP%] {\n  background: #fdecea;\n  color: #c0392b;\n}\n.error-box[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 0.25rem;\n}\n.error-text[_ngcontent-%COMP%] {\n  color: #c0392b;\n  font-size: 0.85rem;\n}\n.summary-card[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 1rem;\n}\n.summary-line[_ngcontent-%COMP%] {\n  color: var(--ink);\n  display: flex;\n  font-size: 0.85rem;\n  gap: 1rem;\n  justify-content: space-between;\n  margin-bottom: 0.5rem;\n}\n.summary-total[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--line);\n  color: var(--ink);\n  display: flex;\n  font-size: 1.05rem;\n  justify-content: space-between;\n  margin-top: 0.75rem;\n  padding-top: 0.75rem;\n}\n.free-hint[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 0.78rem;\n  margin: 0 0 0.25rem;\n}\n.place-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.9rem;\n  font-weight: 700;\n  margin-top: 1.1rem;\n  padding: 0.85rem 1rem;\n  width: 100%;\n}\n.place-button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent);\n}\n.place-button[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.sandbox-note[_ngcontent-%COMP%] {\n  background: #fff6e5;\n  border-radius: 8px;\n  color: #8a5a00;\n  font-size: 0.8rem;\n  margin: 0.5rem 0 0;\n  padding: 0.65rem 0.85rem;\n}\n.variant-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  display: block;\n  font-size: 0.82rem;\n  margin: 0.1rem 0 0.25rem;\n}\n.variant-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--ink);\n}\n.coupon-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.4rem;\n  margin: 1rem 0;\n}\n.coupon-label[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.8rem;\n  font-weight: 700;\n}\n.coupon-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n}\n.coupon-row[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  flex: 1;\n  font-size: 0.9rem;\n  min-width: 0;\n  padding: 0.55rem 0.7rem;\n  text-transform: uppercase;\n}\n.coupon-row[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0 1rem;\n}\n.coupon-row[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.coupon-applied[_ngcontent-%COMP%] {\n  align-items: center;\n  background: #dcfce7;\n  border-radius: 8px;\n  color: #166534;\n  display: flex;\n  font-size: 0.88rem;\n  justify-content: space-between;\n  padding: 0.6rem 0.8rem;\n}\n.coupon-remove[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  color: #166534;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  text-decoration: underline;\n}\n.coupon-hint[_ngcontent-%COMP%] {\n  color: var(--muted);\n}\n.coupon-error[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.discount-line[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #166534;\n}\n@media (max-width: 991px) {\n  .checkout-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .summary-card[_ngcontent-%COMP%] {\n    position: static;\n  }\n}\n/*# sourceMappingURL=checkout.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Checkout, [{
    type: Component,
    args: [{ selector: "app-checkout", imports: [CurrencyPipe, RouterLink], template: `<main class="checkout-page container py-4 py-lg-5">\r
  <div class="checkout-heading">\r
    <p class="eyebrow">Almost there</p>\r
    <h1>Checkout</h1>\r
  </div>\r
\r
  @if (pageLoading()) {\r
  <p class="text-center py-5">Loading your checkout...</p>\r
  } @else if (loadError()) {\r
  <p class="text-center py-5 text-danger">{{ loadError() }}</p>\r
  } @else if (cart.lines().length === 0) {\r
  <section class="checkout-card checkout-empty">\r
    <h2>Your cart is empty</h2>\r
    <p>Add something to your cart before checking out.</p>\r
    <a routerLink="/product-page" class="primary-link">Explore products</a>\r
  </section>\r
  } @else {\r
  <div class="checkout-layout">\r
    <div class="checkout-main">\r
      @if (cart.hasIssues()) {\r
      <div class="notice-box">\r
        Some items in your cart need attention, so you can't place the order\r
        yet.\r
        <a routerLink="/cart">Go to your cart</a>\r
      </div>\r
      } @if (errors().length > 0) {\r
      <div class="error-box" role="alert">\r
        @for (message of errors(); track message) {\r
        <p>{{ message }}</p>\r
        }\r
      </div>\r
      }\r
\r
      <section class="checkout-card">\r
        <h2>1. Delivery address</h2>\r
\r
        @if (addresses().length === 0) {\r
        <p class="muted">You have no saved address yet.</p>\r
        <a routerLink="/account/addresses" class="primary-link"\r
          >Add an address</a\r
        >\r
        } @else {\r
        <div class="address-options">\r
          @for (address of addresses(); track address.id) {\r
          <label\r
            class="address-option"\r
            [class.selected]="selectedAddressId() === address.id"\r
          >\r
            <input\r
              type="radio"\r
              name="address"\r
              [checked]="selectedAddressId() === address.id"\r
              (change)="selectAddress(address.id)"\r
            />\r
            <span class="address-info">\r
              <strong>\r
                {{ address.label }} @if (address.is_default) {\r
                <em class="default-badge">Default</em>\r
                }\r
              </strong>\r
              <small>{{ address.recipient_name }} \xB7 {{ address.phone }}</small>\r
              <small>\r
                {{ address.address_line }}, @if (address.district) { {{\r
                address.district }}, }{{ address.province }}\r
              </small>\r
            </span>\r
          </label>\r
          }\r
        </div>\r
        <a routerLink="/account/addresses" class="small-link"\r
          >Manage addresses</a\r
        >\r
        }\r
      </section>\r
\r
      <section class="checkout-card">\r
        <h2>2. Payment method</h2>\r
\r
        @for (option of paymentOptions; track option.value) {\r
        <label\r
          class="address-option"\r
          [class.selected]="paymentMethod() === option.value"\r
          [class.disabled]="!availableMethods().includes(option.value)"\r
        >\r
          <input\r
            type="radio"\r
            name="payment"\r
            [checked]="paymentMethod() === option.value"\r
            [disabled]="!availableMethods().includes(option.value)"\r
            (change)="selectPayment(option.value)"\r
          />\r
          <span class="address-info">\r
            <strong>\r
              {{ option.label }} @if\r
              (!availableMethods().includes(option.value)) {\r
              <em class="soon-badge">Not available</em>\r
              }\r
            </strong>\r
            <small>{{ option.hint }}</small>\r
          </span>\r
        </label>\r
        } @if (paymentMethod() !== 'cod' && sandboxMode()) {\r
        <p class="sandbox-note">\r
          Test mode: no real money is charged. You will see a sample QR code,\r
          not a real bank code.\r
        </p>\r
        }\r
      </section>\r
\r
      <section class="checkout-card">\r
        <h2>3. Note for the courier (optional)</h2>\r
        <textarea\r
          rows="3"\r
          maxlength="500"\r
          placeholder="For example: please call before delivery"\r
          [value]="note()"\r
          (input)="onNoteInput($event)"\r
        ></textarea>\r
      </section>\r
    </div>\r
\r
    <aside class="summary-card">\r
      <h2>Order summary</h2>\r
\r
      @for (line of cart.lines(); track line.id) {\r
      <div class="summary-line">\r
        <span>\r
          {{ line.product.name }} \xD7 {{ line.quantity }} @if (line.variant; as\r
          variant) {\r
          <small class="variant-text">\r
            @for (option of variant.options; track option.value_id) { {{\r
            option.attribute }}: {{ option.value }}@if (!$last) { \xB7 } }\r
          </small>\r
          }\r
        </span>\r
        <strong>{{ line.line_total | currency }}</strong>\r
      </div>\r
      }\r
\r
      <hr />\r
\r
      <!-- Coupon -->\r
      <div class="coupon-box">\r
        @if (appliedCoupon(); as code) {\r
        <div class="coupon-applied">\r
          <span\r
            ><i class="bi bi-ticket-perforated"></i>\r
            <strong>{{ code }}</strong> applied</span\r
          >\r
          <button type="button" class="coupon-remove" (click)="removeCoupon()">\r
            Remove\r
          </button>\r
        </div>\r
        } @else {\r
        <label class="coupon-label" for="coupon-code">Have a coupon?</label>\r
        <div class="coupon-row">\r
          <input\r
            id="coupon-code"\r
            type="text"\r
            maxlength="40"\r
            placeholder="Enter your code"\r
            autocomplete="off"\r
            [value]="couponInput()"\r
            (input)="onCouponInput($event)"\r
            (keydown.enter)="applyCoupon()"\r
          />\r
          <button\r
            type="button"\r
            (click)="applyCoupon()"\r
            [disabled]="applyingCoupon() || !couponInput().trim() || selectedAddressId() === null"\r
          >\r
            {{ applyingCoupon() ? 'Checking...' : 'Apply' }}\r
          </button>\r
        </div>\r
        @if (selectedAddressId() === null) {\r
        <small class="coupon-hint">Choose a delivery address first.</small>\r
        } } @if (couponError()) {\r
        <small class="coupon-error" role="alert">{{ couponError() }}</small>\r
        }\r
      </div>\r
\r
      @if (quoteLoading()) {\r
      <p class="muted">Calculating delivery...</p>\r
      } @else if (quoteError()) {\r
      <p class="error-text">{{ quoteError() }}</p>\r
      } @else { @if (quote(); as q) {\r
      <div class="summary-line">\r
        <span>Subtotal</span>\r
        <strong>{{ q.subtotal | currency }}</strong>\r
      </div>\r
      @if (q.discount; as d) {\r
      <div class="summary-line discount-line">\r
        <span>Discount ({{ d.code }})</span>\r
        <strong>-{{ d.amount | currency }}</strong>\r
      </div>\r
      }\r
      <div class="summary-line">\r
        <span>Delivery ({{ q.delivery.zone }})</span>\r
        <strong>\r
          @if (q.delivery.is_free) { Free } @else { {{ q.delivery.fee | currency\r
          }} }\r
        </strong>\r
      </div>\r
      @if (q.delivery.amount_to_free_delivery !== null) {\r
      <p class="free-hint">\r
        Add {{ q.delivery.amount_to_free_delivery | currency }} more for free\r
        delivery.\r
      </p>\r
      }\r
      <div class="summary-total">\r
        <span>Total</span>\r
        <strong>{{ q.total | currency }}</strong>\r
      </div>\r
      } @else {\r
      <p class="muted">Choose an address to see the delivery fee.</p>\r
      } }\r
\r
      <button\r
        type="button"\r
        class="place-button"\r
        (click)="placeOrder()"\r
        [disabled]="!canPlaceOrder()"\r
      >\r
        {{ placing() ? 'Placing order...' : 'Place order' }}\r
      </button>\r
      <p class="muted small-print">\r
        @if (paymentMethod() === 'cod') { You pay in cash when your order\r
        arrives. } @else { You will pay in the next step. }\r
      </p>\r
    </aside>\r
  </div>\r
  }\r
</main>\r
`, styles: ["/* src/app/checkout/checkout.css */\n.checkout-heading h1 {\n  color: var(--ink);\n  margin-bottom: 1.5rem;\n}\n.checkout-layout {\n  align-items: start;\n  display: grid;\n  gap: 1.5rem;\n  grid-template-columns: minmax(0, 1fr) 340px;\n}\n.checkout-main {\n  display: grid;\n  gap: 1.25rem;\n}\n.checkout-card,\n.summary-card {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  padding: 1.4rem;\n}\n.checkout-card h2,\n.summary-card h2 {\n  color: var(--ink);\n  font-size: 1.05rem;\n  margin-bottom: 1rem;\n}\n.checkout-empty {\n  text-align: center;\n}\n.muted {\n  color: var(--muted);\n  font-size: 0.85rem;\n}\n.small-print {\n  margin: 0.75rem 0 0;\n  text-align: center;\n}\n.address-options {\n  display: grid;\n  gap: 0.75rem;\n  margin-bottom: 0.75rem;\n}\n.address-option {\n  align-items: flex-start;\n  border: 1px solid var(--line);\n  border-radius: 10px;\n  cursor: pointer;\n  display: flex;\n  gap: 0.75rem;\n  margin-bottom: 0.6rem;\n  padding: 0.85rem 1rem;\n}\n.address-option.selected {\n  background: #fffaf7;\n  border-color: var(--accent);\n}\n.address-option.disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.address-option input {\n  accent-color: var(--accent);\n  margin-top: 0.25rem;\n}\n.address-info {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n}\n.address-info strong {\n  color: var(--ink);\n  font-size: 0.9rem;\n}\n.address-info small {\n  color: var(--muted);\n  font-size: 0.8rem;\n}\n.default-badge,\n.soon-badge {\n  background: #fdeee9;\n  border-radius: 999px;\n  color: var(--accent);\n  font-size: 0.62rem;\n  font-style: normal;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  margin-left: 0.4rem;\n  padding: 0.2rem 0.5rem;\n  text-transform: uppercase;\n}\n.soon-badge {\n  background: #eee;\n  color: var(--muted);\n}\n.checkout-card textarea {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  font-size: 0.9rem;\n  padding: 0.65rem 0.75rem;\n  width: 100%;\n}\n.checkout-card textarea:focus {\n  border-color: var(--accent);\n  outline: none;\n}\n.primary-link {\n  background: var(--ink);\n  border-radius: 8px;\n  color: white;\n  display: inline-block;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.65rem 1rem;\n  text-decoration: none;\n}\n.small-link {\n  color: var(--accent);\n  font-size: 0.8rem;\n  font-weight: 700;\n}\n.notice-box,\n.error-box {\n  border-radius: 10px;\n  font-size: 0.85rem;\n  padding: 0.85rem 1rem;\n}\n.notice-box {\n  background: #fff6e5;\n  color: #8a5a00;\n}\n.error-box {\n  background: #fdecea;\n  color: #c0392b;\n}\n.error-box p {\n  margin: 0 0 0.25rem;\n}\n.error-text {\n  color: #c0392b;\n  font-size: 0.85rem;\n}\n.summary-card {\n  position: sticky;\n  top: 1rem;\n}\n.summary-line {\n  color: var(--ink);\n  display: flex;\n  font-size: 0.85rem;\n  gap: 1rem;\n  justify-content: space-between;\n  margin-bottom: 0.5rem;\n}\n.summary-total {\n  border-top: 1px solid var(--line);\n  color: var(--ink);\n  display: flex;\n  font-size: 1.05rem;\n  justify-content: space-between;\n  margin-top: 0.75rem;\n  padding-top: 0.75rem;\n}\n.free-hint {\n  color: var(--accent);\n  font-size: 0.78rem;\n  margin: 0 0 0.25rem;\n}\n.place-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.9rem;\n  font-weight: 700;\n  margin-top: 1.1rem;\n  padding: 0.85rem 1rem;\n  width: 100%;\n}\n.place-button:hover:not(:disabled) {\n  background: var(--accent);\n}\n.place-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.sandbox-note {\n  background: #fff6e5;\n  border-radius: 8px;\n  color: #8a5a00;\n  font-size: 0.8rem;\n  margin: 0.5rem 0 0;\n  padding: 0.65rem 0.85rem;\n}\n.variant-text {\n  color: var(--muted);\n  display: block;\n  font-size: 0.82rem;\n  margin: 0.1rem 0 0.25rem;\n}\n.variant-text strong {\n  color: var(--ink);\n}\n.coupon-box {\n  display: flex;\n  flex-direction: column;\n  gap: 0.4rem;\n  margin: 1rem 0;\n}\n.coupon-label {\n  color: var(--muted);\n  font-size: 0.8rem;\n  font-weight: 700;\n}\n.coupon-row {\n  display: flex;\n  gap: 0.5rem;\n}\n.coupon-row input {\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  flex: 1;\n  font-size: 0.9rem;\n  min-width: 0;\n  padding: 0.55rem 0.7rem;\n  text-transform: uppercase;\n}\n.coupon-row button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0 1rem;\n}\n.coupon-row button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.coupon-applied {\n  align-items: center;\n  background: #dcfce7;\n  border-radius: 8px;\n  color: #166534;\n  display: flex;\n  font-size: 0.88rem;\n  justify-content: space-between;\n  padding: 0.6rem 0.8rem;\n}\n.coupon-remove {\n  background: none;\n  border: 0;\n  color: #166534;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  text-decoration: underline;\n}\n.coupon-hint {\n  color: var(--muted);\n}\n.coupon-error {\n  color: #c0392b;\n}\n.discount-line strong {\n  color: #166534;\n}\n@media (max-width: 991px) {\n  .checkout-layout {\n    grid-template-columns: 1fr;\n  }\n  .summary-card {\n    position: static;\n  }\n}\n/*# sourceMappingURL=checkout.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Checkout, { className: "Checkout", filePath: "src/app/checkout/checkout.ts", lineNumber: 22 });
})();

// src/app/orders/orders.ts
var _c04 = (a0) => ["/orders", a0];
var _forTrack08 = ($index, $item) => $item.id;
function Orders_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1, "Loading your orders...");
    \u0275\u0275elementEnd();
  }
}
function Orders_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorMessage());
  }
}
function Orders_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 7)(1, "div", 8);
    \u0275\u0275element(2, "i", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2");
    \u0275\u0275text(4, "No orders yet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "When you place an order, it will appear here.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "a", 10);
    \u0275\u0275text(8, "Explore products");
    \u0275\u0275elementEnd()();
  }
}
function Orders_Conditional_12_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 12)(1, "div", 14)(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "p", 15);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 16)(10, "span", 17);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "strong");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "currency");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const order_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(15, _c04, order_r2.id));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(order_r2.order_number);
    \u0275\u0275advance();
    \u0275\u0275classMap(\u0275\u0275interpolate1("status-badge status-", order_r2.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.statusLabels[order_r2.status]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(8, 10, order_r2.created_at, "medium"), " \xB7 ", ctx_r0.itemCount(order_r2), " item(s) ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.paymentLabels[order_r2.payment_status]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 13, order_r2.total));
  }
}
function Orders_Conditional_12_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "nav", 13)(1, "button", 18);
    \u0275\u0275listener("click", function Orders_Conditional_12_Conditional_3_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.goToPage(ctx_r0.currentPage() - 1));
    });
    \u0275\u0275element(2, "i", 19);
    \u0275\u0275text(3, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 18);
    \u0275\u0275listener("click", function Orders_Conditional_12_Conditional_3_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.goToPage(ctx_r0.currentPage() + 1));
    });
    \u0275\u0275text(7, " Next ");
    \u0275\u0275element(8, "i", 20);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.currentPage() === 1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("Page ", ctx_r0.currentPage(), " of ", ctx_r0.lastPage());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.currentPage() === ctx_r0.lastPage());
  }
}
function Orders_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275repeaterCreate(1, Orders_Conditional_12_For_2_Template, 15, 17, "a", 12, _forTrack08);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, Orders_Conditional_12_Conditional_3_Template, 9, 4, "nav", 13);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.orders());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.lastPage() > 1 ? 3 : -1);
  }
}
var Orders = class _Orders {
  orderService = inject(OrderService);
  location = inject(Location);
  router = inject(Router);
  // Friendly texts for the screen (never show the raw codes)
  statusLabels = ORDER_STATUS_LABELS;
  paymentLabels = PAYMENT_STATUS_LABELS;
  // Signals: the template updates automatically when they change
  orders = signal([], ...ngDevMode ? [{ debugName: "orders" }] : []);
  currentPage = signal(1, ...ngDevMode ? [{ debugName: "currentPage" }] : []);
  lastPage = signal(1, ...ngDevMode ? [{ debugName: "lastPage" }] : []);
  total = signal(0, ...ngDevMode ? [{ debugName: "total" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  ngOnInit() {
    this.load(1);
  }
  goBack() {
    if (history.state?.fromOrderDetail === true) {
      this.router.navigateByUrl("/product-page", { replaceUrl: true });
      return;
    }
    const navigationId = history.state?.navigationId;
    if (typeof navigationId === "number" && navigationId > 1) {
      this.location.back();
      return;
    }
    this.router.navigateByUrl("/product-page", { replaceUrl: true });
  }
  load(page) {
    this.loading.set(true);
    this.errorMessage.set("");
    this.orderService.list(page).pipe(finalize(() => this.loading.set(false))).subscribe({
      next: (response) => {
        this.orders.set(response.data);
        this.currentPage.set(response.meta.current_page);
        this.lastPage.set(response.meta.last_page);
        this.total.set(response.meta.total);
      },
      error: (err) => this.errorMessage.set(apiErrorMessage(err))
    });
  }
  // Used by the Previous / Next buttons
  goToPage(page) {
    if (page < 1 || page > this.lastPage()) {
      return;
    }
    this.load(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  // How many items (quantities added up) are in an order
  itemCount(order) {
    return (order.items ?? []).reduce((count, item) => count + item.quantity, 0);
  }
  static \u0275fac = function Orders_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Orders)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Orders, selectors: [["app-orders"]], decls: 13, vars: 1, consts: [[1, "orders-page", "container", "py-4", "py-lg-5"], ["type", "button", 1, "back-button", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-arrow-left"], [1, "orders-heading"], [1, "eyebrow"], [1, "text-center", "py-5"], [1, "text-center", "py-5", "text-danger"], [1, "empty-orders"], [1, "empty-icon"], [1, "bi", "bi-receipt"], ["routerLink", "/product-page", 1, "primary-link"], [1, "order-list"], [1, "order-card", 3, "routerLink"], [1, "pagination-bar"], [1, "order-top"], [1, "order-meta"], [1, "order-bottom"], [1, "payment-text"], ["type", "button", 3, "click", "disabled"], [1, "bi", "bi-arrow-left"], [1, "bi", "bi-arrow-right"]], template: function Orders_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "main", 0)(1, "button", 1);
      \u0275\u0275listener("click", function Orders_Template_button_click_1_listener() {
        return ctx.goBack();
      });
      \u0275\u0275element(2, "i", 2);
      \u0275\u0275text(3, " Back ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "div", 3)(5, "p", 4);
      \u0275\u0275text(6, "Your account");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "h1");
      \u0275\u0275text(8, "My orders");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(9, Orders_Conditional_9_Template, 2, 0, "p", 5)(10, Orders_Conditional_10_Template, 2, 1, "p", 6)(11, Orders_Conditional_11_Template, 9, 0, "section", 7)(12, Orders_Conditional_12_Template, 4, 1);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275conditional(ctx.loading() ? 9 : ctx.errorMessage() ? 10 : ctx.orders().length === 0 ? 11 : 12);
    }
  }, dependencies: [RouterLink, CurrencyPipe, DatePipe], styles: ["\n\n.orders-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: var(--ink);\n  margin-bottom: 1.5rem;\n}\n.order-list[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1rem;\n}\n.order-card[_ngcontent-%COMP%], \n.empty-orders[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n}\n.order-card[_ngcontent-%COMP%] {\n  color: inherit;\n  display: block;\n  padding: 1.15rem 1.3rem;\n  text-decoration: none;\n  transition: box-shadow 0.2s ease, transform 0.2s ease;\n}\n.order-card[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 14px 30px rgb(23 32 51 / 0.1);\n  transform: translateY(-2px);\n}\n.order-top[_ngcontent-%COMP%], \n.order-bottom[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n}\n.order-top[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \n.order-bottom[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--ink);\n}\n.order-meta[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.8rem;\n  margin: 0.35rem 0 0.7rem;\n}\n.payment-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.8rem;\n}\n.status-badge[_ngcontent-%COMP%] {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.25rem 0.65rem;\n  text-transform: uppercase;\n}\n.status-pending[_ngcontent-%COMP%] {\n  background: #fff6e5;\n  color: #8a5a00;\n}\n.status-confirmed[_ngcontent-%COMP%], \n.status-processing[_ngcontent-%COMP%], \n.status-ready_to_ship[_ngcontent-%COMP%] {\n  background: #e8f1ff;\n  color: #1d4f9a;\n}\n.status-shipped[_ngcontent-%COMP%] {\n  background: #efe9ff;\n  color: #5a3fa0;\n}\n.status-delivered[_ngcontent-%COMP%] {\n  background: #e6f6ec;\n  color: #1e7a45;\n}\n.status-cancelled[_ngcontent-%COMP%], \n.status-returned[_ngcontent-%COMP%] {\n  background: #fdecea;\n  color: #c0392b;\n}\n.empty-orders[_ngcontent-%COMP%] {\n  padding: 3rem 1.5rem;\n  text-align: center;\n}\n.empty-icon[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 2rem;\n  margin-bottom: 0.5rem;\n}\n.primary-link[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border-radius: 8px;\n  color: white;\n  display: inline-block;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.65rem 1rem;\n  text-decoration: none;\n}\n.pagination-bar[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-top: 2rem;\n}\n.pagination-bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.65rem 1rem;\n}\n.pagination-bar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  background: var(--muted);\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n/*# sourceMappingURL=orders.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Orders, [{
    type: Component,
    args: [{ selector: "app-orders", imports: [CurrencyPipe, DatePipe, RouterLink], template: `<main class="orders-page container py-4 py-lg-5">\r
  <button type="button" class="back-button" (click)="goBack()">\r
    <i class="bi bi-arrow-left" aria-hidden="true"></i>\r
    Back\r
  </button>\r
\r
  <div class="orders-heading">\r
    <p class="eyebrow">Your account</p>\r
    <h1>My orders</h1>\r
  </div>  \r
\r
  @if (loading()) {\r
    <p class="text-center py-5">Loading your orders...</p>\r
  } @else if (errorMessage()) {\r
    <p class="text-center py-5 text-danger">{{ errorMessage() }}</p>\r
  } @else if (orders().length === 0) {\r
    <section class="empty-orders">\r
      <div class="empty-icon"><i class="bi bi-receipt"></i></div>\r
      <h2>No orders yet</h2>\r
      <p>When you place an order, it will appear here.</p>\r
      <a routerLink="/product-page" class="primary-link">Explore products</a>\r
    </section>\r
  } @else {\r
    <div class="order-list">\r
      @for (order of orders(); track order.id) {\r
        <a class="order-card" [routerLink]="['/orders', order.id]">\r
          <div class="order-top">\r
            <strong>{{ order.order_number }}</strong>\r
            <span class="status-badge status-{{ order.status }}">{{ statusLabels[order.status] }}</span>\r
          </div>\r
          <p class="order-meta">\r
            {{ order.created_at | date: 'medium' }} \xB7 {{ itemCount(order) }} item(s)\r
          </p>\r
          <div class="order-bottom">\r
            <span class="payment-text">{{ paymentLabels[order.payment_status] }}</span>\r
            <strong>{{ order.total | currency }}</strong>\r
          </div>\r
        </a>\r
      }\r
    </div>\r
\r
    @if (lastPage() > 1) {\r
      <nav class="pagination-bar">\r
        <button type="button" (click)="goToPage(currentPage() - 1)" [disabled]="currentPage() === 1">\r
          <i class="bi bi-arrow-left"></i> Previous\r
        </button>\r
        <span>Page {{ currentPage() }} of {{ lastPage() }}</span>\r
        <button type="button" (click)="goToPage(currentPage() + 1)" [disabled]="currentPage() === lastPage()">\r
          Next <i class="bi bi-arrow-right"></i>\r
        </button>\r
      </nav>\r
    }\r
  }\r
</main>`, styles: ["/* src/app/orders/orders.css */\n.orders-heading h1 {\n  color: var(--ink);\n  margin-bottom: 1.5rem;\n}\n.order-list {\n  display: grid;\n  gap: 1rem;\n}\n.order-card,\n.empty-orders {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n}\n.order-card {\n  color: inherit;\n  display: block;\n  padding: 1.15rem 1.3rem;\n  text-decoration: none;\n  transition: box-shadow 0.2s ease, transform 0.2s ease;\n}\n.order-card:hover {\n  box-shadow: 0 14px 30px rgb(23 32 51 / 0.1);\n  transform: translateY(-2px);\n}\n.order-top,\n.order-bottom {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n}\n.order-top strong,\n.order-bottom strong {\n  color: var(--ink);\n}\n.order-meta {\n  color: var(--muted);\n  font-size: 0.8rem;\n  margin: 0.35rem 0 0.7rem;\n}\n.payment-text {\n  color: var(--muted);\n  font-size: 0.8rem;\n}\n.status-badge {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.25rem 0.65rem;\n  text-transform: uppercase;\n}\n.status-pending {\n  background: #fff6e5;\n  color: #8a5a00;\n}\n.status-confirmed,\n.status-processing,\n.status-ready_to_ship {\n  background: #e8f1ff;\n  color: #1d4f9a;\n}\n.status-shipped {\n  background: #efe9ff;\n  color: #5a3fa0;\n}\n.status-delivered {\n  background: #e6f6ec;\n  color: #1e7a45;\n}\n.status-cancelled,\n.status-returned {\n  background: #fdecea;\n  color: #c0392b;\n}\n.empty-orders {\n  padding: 3rem 1.5rem;\n  text-align: center;\n}\n.empty-icon {\n  color: var(--muted);\n  font-size: 2rem;\n  margin-bottom: 0.5rem;\n}\n.primary-link {\n  background: var(--ink);\n  border-radius: 8px;\n  color: white;\n  display: inline-block;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.65rem 1rem;\n  text-decoration: none;\n}\n.pagination-bar {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-top: 2rem;\n}\n.pagination-bar button {\n  background: var(--ink);\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.65rem 1rem;\n}\n.pagination-bar button:disabled {\n  background: var(--muted);\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n/*# sourceMappingURL=orders.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Orders, { className: "Orders", filePath: "src/app/orders/orders.ts", lineNumber: 19 });
})();

// node_modules/@angular/core/fesm2022/rxjs-interop.mjs
function takeUntilDestroyed(destroyRef) {
  if (!destroyRef) {
    ngDevMode && assertInInjectionContext(takeUntilDestroyed);
    destroyRef = inject(DestroyRef);
  }
  const destroyed$ = new Observable((subscriber) => {
    if (destroyRef.destroyed) {
      subscriber.next();
      return;
    }
    const unregisterFn = destroyRef.onDestroy(subscriber.next.bind(subscriber));
    return unregisterFn;
  });
  return (source) => {
    return source.pipe(takeUntil(destroyed$));
  };
}
function toSignal(source, options) {
  typeof ngDevMode !== "undefined" && ngDevMode && assertNotInReactiveContext(toSignal, "Invoking `toSignal` causes new subscriptions every time. Consider moving `toSignal` outside of the reactive context and read the signal value where needed.");
  const requiresCleanup = !options?.manualCleanup;
  if (ngDevMode && requiresCleanup && !options?.injector) {
    assertInInjectionContext(toSignal);
  }
  const cleanupRef = requiresCleanup ? options?.injector?.get(DestroyRef) ?? inject(DestroyRef) : null;
  const equal = makeToSignalEqual(options?.equal);
  let state;
  if (options?.requireSync) {
    state = signal({
      kind: 0
      /* StateKind.NoValue */
    }, { equal });
  } else {
    state = signal({ kind: 1, value: options?.initialValue }, { equal });
  }
  let destroyUnregisterFn;
  const sub = source.subscribe({
    next: (value) => state.set({ kind: 1, value }),
    error: (error) => {
      state.set({ kind: 2, error });
      destroyUnregisterFn?.();
    },
    complete: () => {
      destroyUnregisterFn?.();
    }
    // Completion of the Observable is meaningless to the signal. Signals don't have a concept of
    // "complete".
  });
  if (options?.requireSync && state().kind === 0) {
    throw new RuntimeError(601, (typeof ngDevMode === "undefined" || ngDevMode) && "`toSignal()` called with `requireSync` but `Observable` did not emit synchronously.");
  }
  destroyUnregisterFn = cleanupRef?.onDestroy(sub.unsubscribe.bind(sub));
  return computed(() => {
    const current = state();
    switch (current.kind) {
      case 1:
        return current.value;
      case 2:
        throw current.error;
      case 0:
        throw new RuntimeError(601, (typeof ngDevMode === "undefined" || ngDevMode) && "`toSignal()` called with `requireSync` but `Observable` did not emit synchronously.");
    }
  }, { equal: options?.equal });
}
function makeToSignalEqual(userEquality = Object.is) {
  return (a, b) => a.kind === 1 && b.kind === 1 && userEquality(a.value, b.value);
}

// src/app/order-detail/order-detail.ts
var QRCode = __toESM(require_browser());
var import_sweetalert25 = __toESM(require_sweetalert2_all());
var _c05 = () => ({ fromOrderDetail: true });
var _c1 = () => [];
var _forTrack09 = ($index, $item) => $item.id;
var _forTrack14 = ($index, $item) => $item.attribute;
function OrderDetail_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 3);
    \u0275\u0275text(1, "Loading your order...");
    \u0275\u0275elementEnd();
  }
}
function OrderDetail_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 4)(1, "h2");
    \u0275\u0275text(2, "Order not found");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "This order does not exist or is not yours.");
    \u0275\u0275elementEnd()();
  }
}
function OrderDetail_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorMessage());
  }
}
function OrderDetail_Conditional_7_Conditional_0_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currency");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const o_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Please have ", \u0275\u0275pipeBind1(2, 1, o_r2.total), " ready in cash when it arrives.");
  }
}
function OrderDetail_Conditional_7_Conditional_0_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "Please complete the payment below before the time runs out.");
    \u0275\u0275elementEnd();
  }
}
function OrderDetail_Conditional_7_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "h2");
    \u0275\u0275text(2, "Thank you! Your order has been placed.");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, OrderDetail_Conditional_7_Conditional_0_Conditional_0_Conditional_3_Template, 3, 3, "p")(4, OrderDetail_Conditional_7_Conditional_0_Conditional_0_Conditional_4_Template, 2, 0, "p");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const o_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(o_r2.payment_method === "cod" && o_r2.payment_status === "pending" ? 3 : o_r2.payment_method !== "cod" && o_r2.payment_status === "pending" ? 4 : -1);
  }
}
function OrderDetail_Conditional_7_Conditional_0_Conditional_14_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "strong");
    \u0275\u0275text(2, "SANDBOX");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, ": this is a test payment. No real money is charged, and this QR code is a sample, not a real bank code. ");
    \u0275\u0275elementEnd();
  }
}
function OrderDetail_Conditional_7_Conditional_0_Conditional_14_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 24);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275property("src", ctx_r0.qrImage(), \u0275\u0275sanitizeUrl);
  }
}
function OrderDetail_Conditional_7_Conditional_0_Conditional_14_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Time left to pay: ");
    \u0275\u0275elementStart(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.countdown());
  }
}
function OrderDetail_Conditional_7_Conditional_0_Conditional_14_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " The payment time has ended. We are checking your order... ");
  }
}
function OrderDetail_Conditional_7_Conditional_0_Conditional_14_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 27);
    \u0275\u0275listener("click", function OrderDetail_Conditional_7_Conditional_0_Conditional_14_Conditional_16_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.simulatePayment());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "small", 26);
    \u0275\u0275text(3, "Developer tool: it only exists in test mode on your computer.");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275property("disabled", ctx_r0.simulating());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.simulating() ? "Confirming..." : "Simulate successful payment (sandbox)", " ");
  }
}
function OrderDetail_Conditional_7_Conditional_0_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 12)(1, "h2");
    \u0275\u0275text(2, "Pay for your order");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, OrderDetail_Conditional_7_Conditional_0_Conditional_14_Conditional_3_Template, 4, 0, "div", 22);
    \u0275\u0275elementStart(4, "p", 23);
    \u0275\u0275text(5, " Amount to pay: ");
    \u0275\u0275elementStart(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, OrderDetail_Conditional_7_Conditional_0_Conditional_14_Conditional_10_Template, 1, 1, "img", 24);
    \u0275\u0275elementStart(11, "p", 25);
    \u0275\u0275conditionalCreate(12, OrderDetail_Conditional_7_Conditional_0_Conditional_14_Conditional_12_Template, 3, 1)(13, OrderDetail_Conditional_7_Conditional_0_Conditional_14_Conditional_13_Template, 1, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "p", 26);
    \u0275\u0275text(15, " This page updates by itself when your payment is confirmed. ");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(16, OrderDetail_Conditional_7_Conditional_0_Conditional_14_Conditional_16_Template, 4, 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pay_r4 = ctx;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(pay_r4.is_sandbox ? 3 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 6, pay_r4.amount));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" with ", ctx_r0.methodLabels[pay_r4.method], " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.qrImage() ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.secondsLeft() > 0 ? 12 : 13);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r0.canSimulate && pay_r4.is_sandbox ? 16 : -1);
  }
}
function OrderDetail_Conditional_7_Conditional_0_For_19_Conditional_4_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \xB7 ");
  }
}
function OrderDetail_Conditional_7_Conditional_0_For_19_Conditional_4_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275conditionalCreate(1, OrderDetail_Conditional_7_Conditional_0_For_19_Conditional_4_For_2_Conditional_1_Template, 1, 0);
  }
  if (rf & 2) {
    const option_r5 = ctx.$implicit;
    const \u0275$index_122_r6 = ctx.$index;
    const \u0275$count_122_r7 = ctx.$count;
    \u0275\u0275textInterpolate2(" ", option_r5.attribute, ": ", option_r5.value);
    \u0275\u0275advance();
    \u0275\u0275conditional(!(\u0275$index_122_r6 === \u0275$count_122_r7 - 1) ? 1 : -1);
  }
}
function OrderDetail_Conditional_7_Conditional_0_For_19_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 28);
    \u0275\u0275repeaterCreate(1, OrderDetail_Conditional_7_Conditional_0_For_19_Conditional_4_For_2_Template, 2, 3, null, null, _forTrack14);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx);
  }
}
function OrderDetail_Conditional_7_Conditional_0_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "div")(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, OrderDetail_Conditional_7_Conditional_0_For_19_Conditional_4_Template, 3, 0, "small", 28);
    \u0275\u0275elementStart(5, "small");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "strong");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_14_0;
    const item_r8 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r8.product_name);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_14_0 = item_r8.variant_options) ? 4 : -1, tmp_14_0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(7, 5, item_r8.unit_price), " \xD7 ", item_r8.quantity);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 7, item_r8.line_total));
  }
}
function OrderDetail_Conditional_7_Conditional_0_For_25_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const entry_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(entry_r9.note);
  }
}
function OrderDetail_Conditional_7_Conditional_0_For_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "small");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, OrderDetail_Conditional_7_Conditional_0_For_25_Conditional_6_Template, 2, 1, "small", 29);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const entry_r9 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.statusLabels[entry_r9.to_status]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 3, entry_r9.created_at, "medium"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(entry_r9.note ? 6 : -1);
  }
}
function OrderDetail_Conditional_7_Conditional_0_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Free ");
  }
}
function OrderDetail_Conditional_7_Conditional_0_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "currency");
  }
  if (rf & 2) {
    const o_r2 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, o_r2.delivery_fee), " ");
  }
}
function OrderDetail_Conditional_7_Conditional_0_Conditional_42_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const o_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" (", o_r2.coupon_code, ") ");
  }
}
function OrderDetail_Conditional_7_Conditional_0_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "span");
    \u0275\u0275text(2, "Discount");
    \u0275\u0275conditionalCreate(3, OrderDetail_Conditional_7_Conditional_0_Conditional_42_Conditional_3_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const o_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(o_r2.coupon_code ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("-", \u0275\u0275pipeBind1(6, 2, o_r2.discount_total));
  }
}
function OrderDetail_Conditional_7_Conditional_0_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 20);
    \u0275\u0275text(1, " Test payment: no real money was charged. ");
    \u0275\u0275elementEnd();
  }
}
function OrderDetail_Conditional_7_Conditional_0_Conditional_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const o_r2 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", o_r2.shipping.district, ", ");
  }
}
function OrderDetail_Conditional_7_Conditional_0_Conditional_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const o_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Your note: ", o_r2.customer_note);
  }
}
function OrderDetail_Conditional_7_Conditional_0_Conditional_68_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function OrderDetail_Conditional_7_Conditional_0_Conditional_68_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.cancelOrder());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r0.cancelling());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.cancelling() ? "Cancelling..." : "Cancel order", " ");
  }
}
function OrderDetail_Conditional_7_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, OrderDetail_Conditional_7_Conditional_0_Conditional_0_Template, 5, 1, "div", 6);
    \u0275\u0275elementStart(1, "div", 7)(2, "div")(3, "p", 8);
    \u0275\u0275text(4, "Order");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h1");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 9);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 10)(13, "div", 11);
    \u0275\u0275conditionalCreate(14, OrderDetail_Conditional_7_Conditional_0_Conditional_14_Template, 17, 8, "section", 12);
    \u0275\u0275elementStart(15, "section", 13)(16, "h2");
    \u0275\u0275text(17, "Items");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(18, OrderDetail_Conditional_7_Conditional_0_For_19_Template, 11, 9, "div", 14, _forTrack09);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "section", 13)(21, "h2");
    \u0275\u0275text(22, "Order progress");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "ol", 15);
    \u0275\u0275repeaterCreate(24, OrderDetail_Conditional_7_Conditional_0_For_25_Template, 7, 6, "li", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "aside", 16)(27, "section", 13)(28, "h2");
    \u0275\u0275text(29, "Summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 17)(31, "span");
    \u0275\u0275text(32, "Subtotal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span");
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 17)(37, "span");
    \u0275\u0275text(38, "Delivery");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "span");
    \u0275\u0275conditionalCreate(40, OrderDetail_Conditional_7_Conditional_0_Conditional_40_Template, 1, 0)(41, OrderDetail_Conditional_7_Conditional_0_Conditional_41_Template, 2, 3);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(42, OrderDetail_Conditional_7_Conditional_0_Conditional_42_Template, 7, 4, "div", 17);
    \u0275\u0275elementStart(43, "div", 18)(44, "span");
    \u0275\u0275text(45, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "strong");
    \u0275\u0275text(47);
    \u0275\u0275pipe(48, "currency");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(49, "section", 13)(50, "h2");
    \u0275\u0275text(51, "Payment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "p", 19);
    \u0275\u0275text(53);
    \u0275\u0275elementStart(54, "strong");
    \u0275\u0275text(55);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(56, OrderDetail_Conditional_7_Conditional_0_Conditional_56_Template, 2, 0, "p", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "section", 13)(58, "h2");
    \u0275\u0275text(59, "Delivery address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "p", 19);
    \u0275\u0275text(61);
    \u0275\u0275element(62, "br");
    \u0275\u0275text(63);
    \u0275\u0275element(64, "br");
    \u0275\u0275conditionalCreate(65, OrderDetail_Conditional_7_Conditional_0_Conditional_65_Template, 1, 1);
    \u0275\u0275text(66);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(67, OrderDetail_Conditional_7_Conditional_0_Conditional_67_Template, 2, 1, "p", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(68, OrderDetail_Conditional_7_Conditional_0_Conditional_68_Template, 2, 2, "button", 21);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_8_0;
    const o_r2 = ctx;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r0.justPlaced() && o_r2.status === "pending" ? 0 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(o_r2.order_number);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Placed on ", \u0275\u0275pipeBind2(9, 22, o_r2.created_at, "medium"));
    \u0275\u0275advance(2);
    \u0275\u0275classMap(\u0275\u0275interpolate1("status-badge status-", o_r2.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.statusLabels[o_r2.status]);
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_8_0 = ctx_r0.pendingOnlinePayment()) ? 14 : -1, tmp_8_0);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(o_r2.items ?? \u0275\u0275pureFunction0(29, _c1));
    \u0275\u0275advance(6);
    \u0275\u0275repeater(o_r2.status_history ?? \u0275\u0275pureFunction0(30, _c1));
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(35, 25, o_r2.subtotal));
    \u0275\u0275advance(6);
    \u0275\u0275conditional(o_r2.delivery_fee === 0 ? 40 : 41);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(o_r2.discount_total > 0 ? 42 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(48, 27, o_r2.total));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", ctx_r0.methodLabels[o_r2.payment_method], " \xB7 ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.paymentLabels[o_r2.payment_status]);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.isSandbox(o_r2) ? 56 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2(" ", o_r2.shipping.name, " \xB7 ", o_r2.shipping.phone);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", o_r2.shipping.address_line);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(o_r2.shipping.district ? 65 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", o_r2.shipping.province, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(o_r2.customer_note ? 67 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(o_r2.can_cancel ? 68 : -1);
  }
}
function OrderDetail_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, OrderDetail_Conditional_7_Conditional_0_Template, 69, 31);
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_1_0 = ctx_r0.order()) ? 0 : -1, tmp_1_0);
  }
}
var OrderDetail = class _OrderDetail {
  route = inject(ActivatedRoute);
  orderService = inject(OrderService);
  destroyRef = inject(DestroyRef);
  // Friendly texts for the screen (never show the raw codes)
  statusLabels = ORDER_STATUS_LABELS;
  paymentLabels = PAYMENT_STATUS_LABELS;
  methodLabels = PAYMENT_METHOD_LABELS;
  // The demo "simulate payment" button exists only outside production builds
  canSimulate = !environment.production;
  // Signals: the template updates automatically when they change
  order = signal(null, ...ngDevMode ? [{ debugName: "order" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  notFound = signal(false, ...ngDevMode ? [{ debugName: "notFound" }] : []);
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  cancelling = signal(false, ...ngDevMode ? [{ debugName: "cancelling" }] : []);
  justPlaced = signal(false, ...ngDevMode ? [{ debugName: "justPlaced" }] : []);
  // true right after checkout, to show the "Thank you" banner
  simulating = signal(false, ...ngDevMode ? [{ debugName: "simulating" }] : []);
  qrImage = signal("", ...ngDevMode ? [{ debugName: "qrImage" }] : []);
  // the QR code drawn as a picture
  now = signal(Date.now(), ...ngDevMode ? [{ debugName: "now" }] : []);
  // updated every second, for the countdown
  lastQrText = "";
  // The online payment that is still waiting to be paid (null if there is none)
  pendingOnlinePayment = computed(() => {
    const order = this.order();
    if (!order || order.status !== "pending" || order.payment_status !== "pending" || order.payment_method === "cod") {
      return null;
    }
    return (order.payments ?? []).find((payment) => payment.status === "pending" && payment.method !== "cod") ?? null;
  }, ...ngDevMode ? [{ debugName: "pendingOnlinePayment" }] : []);
  // Seconds left to pay. This is only for display: the server decides when the time is really up.
  secondsLeft = computed(() => {
    const expires = this.order()?.payment_expires_at;
    if (!expires) {
      return 0;
    }
    return Math.max(0, Math.floor((new Date(expires).getTime() - this.now()) / 1e3));
  }, ...ngDevMode ? [{ debugName: "secondsLeft" }] : []);
  // The countdown as minutes:seconds, e.g. 14:05
  countdown = computed(() => {
    const total = this.secondsLeft();
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  }, ...ngDevMode ? [{ debugName: "countdown" }] : []);
  ngOnInit() {
    this.justPlaced.set(this.route.snapshot.queryParamMap.get("placed") === "1");
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get("id"));
      if (!Number.isInteger(id) || id < 1) {
        this.notFound.set(true);
        this.loading.set(false);
        return;
      }
      this.load(id);
    });
    interval(1e3).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.now.set(Date.now()));
    interval(4e3).pipe(takeUntilDestroyed(this.destroyRef), filter(() => this.pendingOnlinePayment() !== null), exhaustMap(() => {
      const id = this.order()?.id;
      if (!id) {
        return EMPTY;
      }
      return this.orderService.get(id).pipe(catchError(() => EMPTY));
    })).subscribe((order) => this.applyOrder(order));
  }
  load(id) {
    this.loading.set(true);
    this.notFound.set(false);
    this.errorMessage.set("");
    this.orderService.get(id).pipe(finalize(() => this.loading.set(false))).subscribe({
      next: (order) => this.applyOrder(order),
      error: (err) => {
        if (err instanceof HttpErrorResponse && err.status === 404) {
          this.notFound.set(true);
        } else {
          this.errorMessage.set(apiErrorMessage(err));
        }
      }
    });
  }
  // Shows a new version of the order, and tells the customer if something important changed
  applyOrder(next) {
    const before = this.order();
    this.order.set(next);
    this.updateQrImage();
    if (before && before.id === next.id) {
      if (before.payment_status !== "paid" && next.payment_status === "paid") {
        showToast("success", "Payment received. Thank you!");
      }
      if (before.status !== "cancelled" && next.status === "cancelled") {
        showToast("warning", "This order was cancelled.");
      }
    }
  }
  // Draws the QR code picture in the browser. The payment text is never sent to another website.
  updateQrImage() {
    const text = this.pendingOnlinePayment()?.qr_payload ?? "";
    if (text === this.lastQrText) {
      return;
    }
    this.lastQrText = text;
    if (!text) {
      this.qrImage.set("");
      return;
    }
    QRCode.toDataURL(text, { width: 240, margin: 1 }).then((url) => {
      if (text === this.lastQrText) {
        this.qrImage.set(url);
      }
    }).catch(() => this.qrImage.set(""));
  }
  // True when any payment of this order is a test payment
  isSandbox(order) {
    return (order.payments ?? []).some((payment) => payment.is_sandbox);
  }
  // Demo only: the sandbox "bank" confirms this customer's own payment
  simulatePayment() {
    const payment = this.pendingOnlinePayment();
    const order = this.order();
    if (!payment?.merchant_reference || !order || this.simulating()) {
      return;
    }
    this.simulating.set(true);
    this.orderService.simulatePayment(payment.merchant_reference).pipe(finalize(() => this.simulating.set(false))).subscribe({
      // Reload the order quietly: the page then shows it as paid
      next: () => this.orderService.get(order.id).subscribe((fresh) => this.applyOrder(fresh)),
      error: (err) => showToast("error", apiErrorMessage(err))
    });
  }
  cancelOrder() {
    const order = this.order();
    if (!order || !order.can_cancel || this.cancelling()) {
      return;
    }
    import_sweetalert25.default.fire({
      title: "Cancel this order?",
      text: `Order ${order.order_number} will be cancelled.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, cancel it",
      cancelButtonText: "Keep my order"
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }
      this.cancelling.set(true);
      this.orderService.cancel(order.id).pipe(finalize(() => this.cancelling.set(false))).subscribe({
        next: (updated) => {
          this.applyOrder(updated);
          this.justPlaced.set(false);
          showToast("success", "Order cancelled");
        },
        error: (err) => {
          showToast("error", apiErrorMessage(err));
          this.load(order.id);
        }
      });
    });
  }
  static \u0275fac = function OrderDetail_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OrderDetail)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OrderDetail, selectors: [["app-order-detail"]], decls: 8, vars: 4, consts: [[1, "order-page", "container", "py-4", "py-lg-5"], ["routerLink", "/orders", 1, "back-link", 3, "replaceUrl", "state"], [1, "bi", "bi-arrow-left"], [1, "text-center", "py-5"], [1, "order-card", "text-center"], [1, "text-center", "py-5", "text-danger"], [1, "thanks-banner"], [1, "order-heading"], [1, "eyebrow"], [1, "order-date"], [1, "order-layout"], [1, "order-main"], [1, "order-card", "pay-card"], [1, "order-card"], [1, "item-row"], [1, "timeline"], [1, "order-side"], [1, "summary-line"], [1, "summary-total"], [1, "plain-text"], [1, "plain-text", "note-text"], ["type", "button", 1, "cancel-button", 3, "disabled"], [1, "sandbox-banner"], [1, "pay-amount"], ["alt", "Sample payment QR code", "width", "240", "height", "240", 1, "qr-image", 3, "src"], [1, "pay-timer"], [1, "muted-text"], ["type", "button", 1, "simulate-button", 3, "click", "disabled"], [1, "variant-text"], [1, "timeline-note"], ["type", "button", 1, "cancel-button", 3, "click", "disabled"]], template: function OrderDetail_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "main", 0)(1, "a", 1);
      \u0275\u0275element(2, "i", 2);
      \u0275\u0275text(3, " All orders ");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(4, OrderDetail_Conditional_4_Template, 2, 0, "p", 3)(5, OrderDetail_Conditional_5_Template, 5, 0, "section", 4)(6, OrderDetail_Conditional_6_Template, 2, 1, "p", 5)(7, OrderDetail_Conditional_7_Template, 1, 1);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275property("replaceUrl", true)("state", \u0275\u0275pureFunction0(3, _c05));
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.loading() ? 4 : ctx.notFound() ? 5 : ctx.errorMessage() ? 6 : 7);
    }
  }, dependencies: [RouterLink, CurrencyPipe, DatePipe], styles: ['\n\n.back-link[_ngcontent-%COMP%] {\n  color: var(--accent);\n  display: inline-block;\n  font-size: 0.82rem;\n  font-weight: 700;\n  margin-bottom: 1.25rem;\n  text-decoration: none;\n}\n.thanks-banner[_ngcontent-%COMP%] {\n  background: #e6f6ec;\n  border-radius: 12px;\n  color: #1e7a45;\n  margin-bottom: 1.5rem;\n  padding: 1rem 1.25rem;\n}\n.thanks-banner[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.05rem;\n  margin: 0 0 0.25rem;\n}\n.thanks-banner[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 0.88rem;\n  margin: 0;\n}\n.order-heading[_ngcontent-%COMP%] {\n  align-items: flex-start;\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n  margin-bottom: 1.5rem;\n}\n.order-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.5rem;\n  margin: 0;\n}\n.order-date[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.82rem;\n  margin: 0.3rem 0 0;\n}\n.order-layout[_ngcontent-%COMP%] {\n  align-items: start;\n  display: grid;\n  gap: 1.5rem;\n  grid-template-columns: minmax(0, 1fr) 320px;\n}\n.order-main[_ngcontent-%COMP%], \n.order-side[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1.25rem;\n}\n.order-card[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  padding: 1.3rem;\n}\n.order-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1rem;\n  margin-bottom: 0.9rem;\n}\n.item-row[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n  padding: 0.6rem 0;\n}\n.item-row[_ngcontent-%COMP%]    + .item-row[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--line);\n}\n.item-row[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.item-row[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.timeline[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0 0 0 1rem;\n}\n.timeline[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  border-left: 2px solid var(--line);\n  display: flex;\n  flex-direction: column;\n  padding: 0 0 1rem 1rem;\n  position: relative;\n}\n.timeline[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]::before {\n  background: var(--accent);\n  border-radius: 50%;\n  content: "";\n  height: 10px;\n  left: -6px;\n  position: absolute;\n  top: 4px;\n  width: 10px;\n}\n.timeline[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:last-child {\n  padding-bottom: 0;\n}\n.timeline[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.timeline-note[_ngcontent-%COMP%] {\n  color: var(--ink);\n}\n.summary-line[_ngcontent-%COMP%], \n.summary-total[_ngcontent-%COMP%] {\n  color: var(--ink);\n  display: flex;\n  font-size: 0.88rem;\n  justify-content: space-between;\n  margin-bottom: 0.45rem;\n}\n.summary-total[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--line);\n  font-size: 1.05rem;\n  margin-top: 0.6rem;\n  padding-top: 0.7rem;\n}\n.plain-text[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 0.88rem;\n  margin: 0;\n}\n.note-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  margin-top: 0.7rem;\n}\n.cancel-button[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid #c0392b;\n  border-radius: 8px;\n  color: #c0392b;\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.75rem 1rem;\n  width: 100%;\n}\n.cancel-button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #fdecea;\n}\n.cancel-button[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.status-badge[_ngcontent-%COMP%] {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.3rem 0.75rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.status-pending[_ngcontent-%COMP%] {\n  background: #fff6e5;\n  color: #8a5a00;\n}\n.status-confirmed[_ngcontent-%COMP%], \n.status-processing[_ngcontent-%COMP%], \n.status-ready_to_ship[_ngcontent-%COMP%] {\n  background: #e8f1ff;\n  color: #1d4f9a;\n}\n.status-shipped[_ngcontent-%COMP%] {\n  background: #efe9ff;\n  color: #5a3fa0;\n}\n.status-delivered[_ngcontent-%COMP%] {\n  background: #e6f6ec;\n  color: #1e7a45;\n}\n.status-cancelled[_ngcontent-%COMP%], \n.status-returned[_ngcontent-%COMP%] {\n  background: #fdecea;\n  color: #c0392b;\n}\n.pay-card[_ngcontent-%COMP%] {\n  text-align: center;\n}\n.sandbox-banner[_ngcontent-%COMP%] {\n  background: #fff6e5;\n  border-radius: 8px;\n  color: #8a5a00;\n  font-size: 0.82rem;\n  margin-bottom: 1rem;\n  padding: 0.7rem 0.9rem;\n  text-align: left;\n}\n.pay-amount[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 0.95rem;\n  margin: 0 0 1rem;\n}\n.qr-image[_ngcontent-%COMP%] {\n  border: 1px solid var(--line);\n  border-radius: 12px;\n  display: block;\n  margin: 0 auto 1rem;\n}\n.pay-timer[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1rem;\n  margin: 0 0 0.3rem;\n}\n.muted-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  display: block;\n  font-size: 0.78rem;\n  margin: 0.3rem 0 0;\n}\n.simulate-button[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px dashed var(--accent);\n  border-radius: 8px;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  margin-top: 1rem;\n  padding: 0.7rem 1rem;\n}\n.simulate-button[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.variant-text[_ngcontent-%COMP%] {\n  color: var(--muted);\n  display: block;\n  font-size: 0.82rem;\n  margin: 0.1rem 0 0.25rem;\n}\n.variant-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--ink);\n}\n@media (max-width: 991px) {\n  .order-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=order-detail.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OrderDetail, [{
    type: Component,
    args: [{ selector: "app-order-detail", imports: [CurrencyPipe, DatePipe, RouterLink], template: `<main class="order-page container py-4 py-lg-5">\r
  <a\r
    routerLink="/orders"\r
    [replaceUrl]="true"\r
    [state]="{ fromOrderDetail: true }"\r
    class="back-link"\r
  >\r
    <i class="bi bi-arrow-left"></i> All orders\r
  </a>\r
\r
  @if (loading()) {\r
  <p class="text-center py-5">Loading your order...</p>\r
  } @else if (notFound()) {\r
  <section class="order-card text-center">\r
    <h2>Order not found</h2>\r
    <p>This order does not exist or is not yours.</p>\r
  </section>\r
  } @else if (errorMessage()) {\r
  <p class="text-center py-5 text-danger">{{ errorMessage() }}</p>\r
  } @else { @if (order(); as o) { @if (justPlaced() && o.status === 'pending') {\r
  <div class="thanks-banner">\r
    <h2>Thank you! Your order has been placed.</h2>\r
    @if (o.payment_method === 'cod' && o.payment_status === 'pending') {\r
    <p>Please have {{ o.total | currency }} ready in cash when it arrives.</p>\r
    } @else if (o.payment_method !== 'cod' && o.payment_status === 'pending') {\r
    <p>Please complete the payment below before the time runs out.</p>\r
    }\r
  </div>\r
  }\r
\r
  <div class="order-heading">\r
    <div>\r
      <p class="eyebrow">Order</p>\r
      <h1>{{ o.order_number }}</h1>\r
      <p class="order-date">Placed on {{ o.created_at | date: 'medium' }}</p>\r
    </div>\r
    <span class="status-badge status-{{ o.status }}"\r
      >{{ statusLabels[o.status] }}</span\r
    >\r
  </div>\r
\r
  <div class="order-layout">\r
    <div class="order-main">\r
      @if (pendingOnlinePayment(); as pay) {\r
      <section class="order-card pay-card">\r
        <h2>Pay for your order</h2>\r
\r
        @if (pay.is_sandbox) {\r
        <div class="sandbox-banner">\r
          <strong>SANDBOX</strong>: this is a test payment. No real money is\r
          charged, and this QR code is a sample, not a real bank code.\r
        </div>\r
        }\r
\r
        <p class="pay-amount">\r
          Amount to pay: <strong>{{ pay.amount | currency }}</strong> with {{\r
          methodLabels[pay.method] }}\r
        </p>\r
\r
        @if (qrImage()) {\r
        <img\r
          [src]="qrImage()"\r
          class="qr-image"\r
          alt="Sample payment QR code"\r
          width="240"\r
          height="240"\r
        />\r
        }\r
\r
        <p class="pay-timer">\r
          @if (secondsLeft() > 0) { Time left to pay:\r
          <strong>{{ countdown() }}</strong>\r
          } @else { The payment time has ended. We are checking your order... }\r
        </p>\r
        <p class="muted-text">\r
          This page updates by itself when your payment is confirmed.\r
        </p>\r
\r
        @if (canSimulate && pay.is_sandbox) {\r
        <button\r
          type="button"\r
          class="simulate-button"\r
          (click)="simulatePayment()"\r
          [disabled]="simulating()"\r
        >\r
          {{ simulating() ? 'Confirming...' : 'Simulate successful payment\r
          (sandbox)' }}\r
        </button>\r
        <small class="muted-text"\r
          >Developer tool: it only exists in test mode on your computer.</small\r
        >\r
        }\r
      </section>\r
      }\r
      <section class="order-card">\r
        <h2>Items</h2>\r
        @for (item of o.items ?? []; track item.id) {\r
        <div class="item-row">\r
          <div>\r
            <strong>{{ item.product_name }}</strong>\r
            @if (item.variant_options; as options) {\r
            <small class="variant-text">\r
              @for (option of options; track option.attribute) { {{\r
              option.attribute }}: {{ option.value }}@if (!$last) { \xB7 } }\r
            </small>\r
            }\r
            <small\r
              >{{ item.unit_price | currency }} \xD7 {{ item.quantity }}</small\r
            >\r
          </div>\r
          <strong>{{ item.line_total | currency }}</strong>\r
        </div>\r
        }\r
      </section>\r
\r
      <section class="order-card">\r
        <h2>Order progress</h2>\r
        <ol class="timeline">\r
          @for (entry of o.status_history ?? []; track $index) {\r
          <li>\r
            <strong>{{ statusLabels[entry.to_status] }}</strong>\r
            <small>{{ entry.created_at | date: 'medium' }}</small>\r
            @if (entry.note) {\r
            <small class="timeline-note">{{ entry.note }}</small>\r
            }\r
          </li>\r
          }\r
        </ol>\r
      </section>\r
    </div>\r
\r
    <aside class="order-side">\r
      <section class="order-card">\r
        <h2>Summary</h2>\r
        <div class="summary-line">\r
          <span>Subtotal</span><span>{{ o.subtotal | currency }}</span>\r
        </div>\r
        <div class="summary-line">\r
          <span>Delivery</span>\r
          <span\r
            >@if (o.delivery_fee === 0) { Free } @else { {{ o.delivery_fee |\r
            currency }} }</span\r
          >\r
        </div>\r
        @if (o.discount_total > 0) {\r
        <div class="summary-line">\r
          <span>Discount@if (o.coupon_code) { ({{ o.coupon_code }}) }</span\r
          ><span>-{{ o.discount_total | currency }}</span>\r
        </div>\r
        }\r
        <div class="summary-total">\r
          <span>Total</span><strong>{{ o.total | currency }}</strong>\r
        </div>\r
      </section>\r
\r
      <section class="order-card">\r
        <h2>Payment</h2>\r
        <p class="plain-text">\r
          {{ methodLabels[o.payment_method] }} \xB7\r
          <strong>{{ paymentLabels[o.payment_status] }}</strong>\r
        </p>\r
        @if (isSandbox(o)) {\r
        <p class="plain-text note-text">\r
          Test payment: no real money was charged.\r
        </p>\r
        }\r
      </section>\r
\r
      <section class="order-card">\r
        <h2>Delivery address</h2>\r
        <p class="plain-text">\r
          {{ o.shipping.name }} \xB7 {{ o.shipping.phone }}<br />\r
          {{ o.shipping.address_line }}<br />\r
          @if (o.shipping.district) { {{ o.shipping.district }}, }{{\r
          o.shipping.province }}\r
        </p>\r
        @if (o.customer_note) {\r
        <p class="plain-text note-text">Your note: {{ o.customer_note }}</p>\r
        }\r
      </section>\r
\r
      @if (o.can_cancel) {\r
      <button\r
        type="button"\r
        class="cancel-button"\r
        (click)="cancelOrder()"\r
        [disabled]="cancelling()"\r
      >\r
        {{ cancelling() ? 'Cancelling...' : 'Cancel order' }}\r
      </button>\r
      }\r
    </aside>\r
  </div>\r
  } }\r
</main>\r
`, styles: ['/* src/app/order-detail/order-detail.css */\n.back-link {\n  color: var(--accent);\n  display: inline-block;\n  font-size: 0.82rem;\n  font-weight: 700;\n  margin-bottom: 1.25rem;\n  text-decoration: none;\n}\n.thanks-banner {\n  background: #e6f6ec;\n  border-radius: 12px;\n  color: #1e7a45;\n  margin-bottom: 1.5rem;\n  padding: 1rem 1.25rem;\n}\n.thanks-banner h2 {\n  font-size: 1.05rem;\n  margin: 0 0 0.25rem;\n}\n.thanks-banner p {\n  font-size: 0.88rem;\n  margin: 0;\n}\n.order-heading {\n  align-items: flex-start;\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n  margin-bottom: 1.5rem;\n}\n.order-heading h1 {\n  color: var(--ink);\n  font-size: 1.5rem;\n  margin: 0;\n}\n.order-date {\n  color: var(--muted);\n  font-size: 0.82rem;\n  margin: 0.3rem 0 0;\n}\n.order-layout {\n  align-items: start;\n  display: grid;\n  gap: 1.5rem;\n  grid-template-columns: minmax(0, 1fr) 320px;\n}\n.order-main,\n.order-side {\n  display: grid;\n  gap: 1.25rem;\n}\n.order-card {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: 0 8px 22px rgb(23 32 51 / 0.04);\n  padding: 1.3rem;\n}\n.order-card h2 {\n  color: var(--ink);\n  font-size: 1rem;\n  margin-bottom: 0.9rem;\n}\n.item-row {\n  align-items: center;\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n  padding: 0.6rem 0;\n}\n.item-row + .item-row {\n  border-top: 1px solid var(--line);\n}\n.item-row div {\n  display: flex;\n  flex-direction: column;\n}\n.item-row small {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.timeline {\n  list-style: none;\n  margin: 0;\n  padding: 0 0 0 1rem;\n}\n.timeline li {\n  border-left: 2px solid var(--line);\n  display: flex;\n  flex-direction: column;\n  padding: 0 0 1rem 1rem;\n  position: relative;\n}\n.timeline li::before {\n  background: var(--accent);\n  border-radius: 50%;\n  content: "";\n  height: 10px;\n  left: -6px;\n  position: absolute;\n  top: 4px;\n  width: 10px;\n}\n.timeline li:last-child {\n  padding-bottom: 0;\n}\n.timeline small {\n  color: var(--muted);\n  font-size: 0.78rem;\n}\n.timeline-note {\n  color: var(--ink);\n}\n.summary-line,\n.summary-total {\n  color: var(--ink);\n  display: flex;\n  font-size: 0.88rem;\n  justify-content: space-between;\n  margin-bottom: 0.45rem;\n}\n.summary-total {\n  border-top: 1px solid var(--line);\n  font-size: 1.05rem;\n  margin-top: 0.6rem;\n  padding-top: 0.7rem;\n}\n.plain-text {\n  color: var(--ink);\n  font-size: 0.88rem;\n  margin: 0;\n}\n.note-text {\n  color: var(--muted);\n  margin-top: 0.7rem;\n}\n.cancel-button {\n  background: transparent;\n  border: 1px solid #c0392b;\n  border-radius: 8px;\n  color: #c0392b;\n  cursor: pointer;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 0.75rem 1rem;\n  width: 100%;\n}\n.cancel-button:hover:not(:disabled) {\n  background: #fdecea;\n}\n.cancel-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.status-badge {\n  background: #eef1f5;\n  border-radius: 999px;\n  color: #3d4a5c;\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  padding: 0.3rem 0.75rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.status-pending {\n  background: #fff6e5;\n  color: #8a5a00;\n}\n.status-confirmed,\n.status-processing,\n.status-ready_to_ship {\n  background: #e8f1ff;\n  color: #1d4f9a;\n}\n.status-shipped {\n  background: #efe9ff;\n  color: #5a3fa0;\n}\n.status-delivered {\n  background: #e6f6ec;\n  color: #1e7a45;\n}\n.status-cancelled,\n.status-returned {\n  background: #fdecea;\n  color: #c0392b;\n}\n.pay-card {\n  text-align: center;\n}\n.sandbox-banner {\n  background: #fff6e5;\n  border-radius: 8px;\n  color: #8a5a00;\n  font-size: 0.82rem;\n  margin-bottom: 1rem;\n  padding: 0.7rem 0.9rem;\n  text-align: left;\n}\n.pay-amount {\n  color: var(--ink);\n  font-size: 0.95rem;\n  margin: 0 0 1rem;\n}\n.qr-image {\n  border: 1px solid var(--line);\n  border-radius: 12px;\n  display: block;\n  margin: 0 auto 1rem;\n}\n.pay-timer {\n  color: var(--ink);\n  font-size: 1rem;\n  margin: 0 0 0.3rem;\n}\n.muted-text {\n  color: var(--muted);\n  display: block;\n  font-size: 0.78rem;\n  margin: 0.3rem 0 0;\n}\n.simulate-button {\n  background: transparent;\n  border: 1px dashed var(--accent);\n  border-radius: 8px;\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  margin-top: 1rem;\n  padding: 0.7rem 1rem;\n}\n.simulate-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n.variant-text {\n  color: var(--muted);\n  display: block;\n  font-size: 0.82rem;\n  margin: 0.1rem 0 0.25rem;\n}\n.variant-text strong {\n  color: var(--ink);\n}\n@media (max-width: 991px) {\n  .order-layout {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=order-detail.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OrderDetail, { className: "OrderDetail", filePath: "src/app/order-detail/order-detail.ts", lineNumber: 33 });
})();

// src/app/account/account.ts
function Account_Conditional_11_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275listener("click", function Account_Conditional_11_Conditional_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.startEditing());
    });
    \u0275\u0275element(1, "i", 27);
    \u0275\u0275text(2, " Edit details ");
    \u0275\u0275elementEnd();
  }
}
function Account_Conditional_11_Conditional_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formError());
  }
}
function Account_Conditional_11_Conditional_11_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 33);
    \u0275\u0275text(1, "Name is required.");
    \u0275\u0275elementEnd();
  }
}
function Account_Conditional_11_Conditional_11_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 33);
    \u0275\u0275text(1, "Name must be 255 characters or fewer.");
    \u0275\u0275elementEnd();
  }
}
function Account_Conditional_11_Conditional_11_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.serverError("name"));
  }
}
function Account_Conditional_11_Conditional_11_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 33);
    \u0275\u0275text(1, "Email address is required.");
    \u0275\u0275elementEnd();
  }
}
function Account_Conditional_11_Conditional_11_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 33);
    \u0275\u0275text(1, "Enter a valid email address.");
    \u0275\u0275elementEnd();
  }
}
function Account_Conditional_11_Conditional_11_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 33);
    \u0275\u0275text(1, "Email address must be 255 characters or fewer.");
    \u0275\u0275elementEnd();
  }
}
function Account_Conditional_11_Conditional_11_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.serverError("email"));
  }
}
function Account_Conditional_11_Conditional_11_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 33);
    \u0275\u0275text(1, "Enter a valid phone number.");
    \u0275\u0275elementEnd();
  }
}
function Account_Conditional_11_Conditional_11_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.serverError("phone"));
  }
}
function Account_Conditional_11_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 28);
    \u0275\u0275listener("ngSubmit", function Account_Conditional_11_Conditional_11_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.saveProfile());
    });
    \u0275\u0275conditionalCreate(1, Account_Conditional_11_Conditional_11_Conditional_1_Template, 2, 1, "p", 29);
    \u0275\u0275elementStart(2, "div", 30)(3, "label", 31);
    \u0275\u0275text(4, "Full name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "input", 32);
    \u0275\u0275conditionalCreate(6, Account_Conditional_11_Conditional_11_Conditional_6_Template, 2, 0, "small", 33)(7, Account_Conditional_11_Conditional_11_Conditional_7_Template, 2, 0, "small", 33)(8, Account_Conditional_11_Conditional_11_Conditional_8_Template, 2, 1, "small", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 30)(10, "label", 34);
    \u0275\u0275text(11, "Email address");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "input", 35);
    \u0275\u0275conditionalCreate(13, Account_Conditional_11_Conditional_11_Conditional_13_Template, 2, 0, "small", 33)(14, Account_Conditional_11_Conditional_11_Conditional_14_Template, 2, 0, "small", 33)(15, Account_Conditional_11_Conditional_11_Conditional_15_Template, 2, 0, "small", 33)(16, Account_Conditional_11_Conditional_11_Conditional_16_Template, 2, 1, "small", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 30)(18, "label", 36);
    \u0275\u0275text(19, "Phone number ");
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275text(21, "(optional)");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(22, "input", 37);
    \u0275\u0275conditionalCreate(23, Account_Conditional_11_Conditional_11_Conditional_23_Template, 2, 0, "small", 33)(24, Account_Conditional_11_Conditional_11_Conditional_24_Template, 2, 1, "small", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 38)(26, "button", 39);
    \u0275\u0275listener("click", function Account_Conditional_11_Conditional_11_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cancelEditing());
    });
    \u0275\u0275text(27, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "button", 40);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("formGroup", ctx_r1.form);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.formError() ? 1 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r1.form.controls.name.touched && ctx_r1.form.controls.name.hasError("required") ? 6 : ctx_r1.form.controls.name.touched && ctx_r1.form.controls.name.hasError("maxlength") ? 7 : ctx_r1.serverError("name") ? 8 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r1.form.controls.email.touched && ctx_r1.form.controls.email.hasError("required") ? 13 : ctx_r1.form.controls.email.touched && ctx_r1.form.controls.email.hasError("email") ? 14 : ctx_r1.form.controls.email.touched && ctx_r1.form.controls.email.hasError("maxlength") ? 15 : ctx_r1.serverError("email") ? 16 : -1);
    \u0275\u0275advance(10);
    \u0275\u0275conditional(ctx_r1.form.controls.phone.touched && ctx_r1.form.controls.phone.hasError("pattern") ? 23 : ctx_r1.serverError("phone") ? 24 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.saving());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.saving() ? "Saving..." : "Save changes", " ");
  }
}
function Account_Conditional_11_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "dl", 14)(1, "div")(2, "dt");
    \u0275\u0275text(3, "Email address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "dd");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div")(7, "dt");
    \u0275\u0275text(8, "Phone number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "dd");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const user_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(user_r4.email);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(user_r4.phone || "Not added yet");
  }
}
function Account_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 7)(1, "div", 8);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 9)(4, "div", 10)(5, "div")(6, "p", 4);
    \u0275\u0275text(7, "Personal information");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "h2", 11);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(10, Account_Conditional_11_Conditional_10_Template, 3, 0, "button", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, Account_Conditional_11_Conditional_11_Template, 30, 8, "form", 13)(12, Account_Conditional_11_Conditional_12_Template, 11, 2, "dl", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "section", 15)(14, "div", 16)(15, "div")(16, "p", 4);
    \u0275\u0275text(17, "Quick access");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "h2", 17);
    \u0275\u0275text(19, "Your shopping information");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 18)(21, "a", 19)(22, "span", 20);
    \u0275\u0275element(23, "i", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span", 22)(25, "strong");
    \u0275\u0275text(26, "Order history");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "small");
    \u0275\u0275text(28, "View orders, payment status, and delivery progress.");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(29, "i", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "a", 24)(31, "span", 20);
    \u0275\u0275element(32, "i", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span", 22)(34, "strong");
    \u0275\u0275text(35, "Delivery addresses");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "small");
    \u0275\u0275text(37, "Manage saved locations and your default address.");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(38, "i", 23);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const user_r4 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", user_r4.name.charAt(0).toUpperCase(), " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(user_r4.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.editing() ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.editing() ? 11 : 12);
  }
}
function Account_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1, "Loading your account...");
    \u0275\u0275elementEnd();
  }
}
function Account_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 6);
    \u0275\u0275element(1, "i", 41);
    \u0275\u0275elementStart(2, "h2");
    \u0275\u0275text(3, "We couldn't load your account");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 42);
    \u0275\u0275listener("click", function Account_Conditional_13_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.loadProfile());
    });
    \u0275\u0275text(7, "Try again");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.loadError() || "Please try again.");
  }
}
var Account = class _Account {
  auth = inject(AuthService);
  fb = inject(FormBuilder);
  location = inject(Location);
  router = inject(Router);
  loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : []);
  loadError = signal("", ...ngDevMode ? [{ debugName: "loadError" }] : []);
  editing = signal(false, ...ngDevMode ? [{ debugName: "editing" }] : []);
  saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : []);
  formError = signal("", ...ngDevMode ? [{ debugName: "formError" }] : []);
  serverErrors = signal({}, ...ngDevMode ? [{ debugName: "serverErrors" }] : []);
  form = this.fb.nonNullable.group({
    name: ["", [Validators.required, Validators.maxLength(255)]],
    email: ["", [Validators.required, Validators.email, Validators.maxLength(255)]],
    phone: ["", [Validators.pattern(/^\+?[0-9 \-]{8,20}$/)]]
  });
  ngOnInit() {
    if (!this.auth.user()) {
      this.loadProfile();
    }
  }
  loadProfile() {
    this.loading.set(true);
    this.loadError.set("");
    this.auth.loadCurrentUser().pipe(finalize(() => this.loading.set(false))).subscribe({
      error: (err) => this.loadError.set(apiErrorMessage(err))
    });
  }
  goBack() {
    const navigationId = history.state?.navigationId;
    if (typeof navigationId === "number" && navigationId > 1) {
      this.location.back();
      return;
    }
    this.router.navigateByUrl("/");
  }
  startEditing() {
    const user = this.auth.user();
    if (!user) {
      return;
    }
    this.form.reset({
      name: user.name,
      email: user.email,
      phone: user.phone ?? ""
    });
    this.clearFormErrors();
    this.editing.set(true);
  }
  cancelEditing() {
    this.editing.set(false);
    this.clearFormErrors();
  }
  saveProfile() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    this.clearFormErrors();
    const value = this.form.getRawValue();
    this.auth.updateProfile({
      name: value.name.trim(),
      email: value.email.trim(),
      phone: value.phone.trim() || null
    }).pipe(finalize(() => this.saving.set(false))).subscribe({
      next: () => {
        this.editing.set(false);
        showToast("success", "Account details updated");
      },
      error: (err) => this.handleUpdateError(err)
    });
  }
  serverError(field) {
    return this.serverErrors()[field]?.[0] ?? "";
  }
  handleUpdateError(err) {
    if (err instanceof HttpErrorResponse && err.status === 422 && err.error?.errors) {
      this.serverErrors.set(err.error.errors);
    } else {
      this.formError.set(apiErrorMessage(err));
    }
  }
  clearFormErrors() {
    this.formError.set("");
    this.serverErrors.set({});
  }
  static \u0275fac = function Account_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Account)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Account, selectors: [["app-account"]], decls: 14, vars: 1, consts: [[1, "account-page", "container", "py-4", "py-lg-5"], ["type", "button", 1, "back-button", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-arrow-left"], [1, "account-heading"], [1, "eyebrow"], ["role", "status", 1, "account-state"], ["role", "alert", 1, "account-state"], ["aria-labelledby", "profile-title", 1, "profile-card"], ["aria-hidden", "true", 1, "profile-avatar"], [1, "profile-content"], [1, "profile-heading"], ["id", "profile-title"], ["type", "button", 1, "edit-button"], ["novalidate", "", 1, "profile-form", 3, "formGroup"], [1, "profile-details"], ["aria-labelledby", "account-links-title", 1, "account-section"], [1, "section-heading"], ["id", "account-links-title"], [1, "account-links"], ["routerLink", "/orders", 1, "account-link-card"], [1, "account-link-icon"], [1, "bi", "bi-receipt"], [1, "account-link-copy"], ["aria-hidden", "true", 1, "bi", "bi-arrow-right", "account-link-arrow"], ["routerLink", "/account/addresses", 1, "account-link-card"], [1, "bi", "bi-geo-alt"], ["type", "button", 1, "edit-button", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-pencil"], ["novalidate", "", 1, "profile-form", 3, "ngSubmit", "formGroup"], ["role", "alert", 1, "form-error"], [1, "form-field"], ["for", "profile-name"], ["id", "profile-name", "type", "text", "formControlName", "name", "autocomplete", "name"], [1, "field-error"], ["for", "profile-email"], ["id", "profile-email", "type", "email", "formControlName", "email", "autocomplete", "email"], ["for", "profile-phone"], ["id", "profile-phone", "type", "tel", "formControlName", "phone", "autocomplete", "tel"], [1, "form-actions"], ["type", "button", 1, "cancel-button", 3, "click", "disabled"], ["type", "submit", 1, "save-button", 3, "disabled"], ["aria-hidden", "true", 1, "bi", "bi-person-exclamation"], ["type", "button", 1, "retry-button", 3, "click"]], template: function Account_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "main", 0)(1, "button", 1);
      \u0275\u0275listener("click", function Account_Template_button_click_1_listener() {
        return ctx.goBack();
      });
      \u0275\u0275element(2, "i", 2);
      \u0275\u0275text(3, " Back ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "header", 3)(5, "p", 4);
      \u0275\u0275text(6, "Your account");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "h1");
      \u0275\u0275text(8, "Account overview");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "p");
      \u0275\u0275text(10, "Manage your personal information, orders, and delivery addresses.");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(11, Account_Conditional_11_Template, 39, 4)(12, Account_Conditional_12_Template, 2, 0, "p", 5)(13, Account_Conditional_13_Template, 8, 1, "section", 6);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_0_0;
      \u0275\u0275advance(11);
      \u0275\u0275conditional((tmp_0_0 = ctx.auth.user()) ? 11 : ctx.loading() ? 12 : 13, tmp_0_0);
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], styles: ["\n\n.account-page[_ngcontent-%COMP%] {\n  max-width: 1000px;\n  min-height: 60vh;\n}\n.account-heading[_ngcontent-%COMP%] {\n  margin-bottom: 1.75rem;\n}\n.eyebrow[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.14em;\n  margin: 0 0 0.45rem;\n  text-transform: uppercase;\n}\n.account-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%], \n.section-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-family: var(--font-display);\n  margin: 0;\n}\n.account-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: clamp(2rem, 4vw, 2.8rem);\n}\n.account-heading[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%]:last-child {\n  color: var(--muted);\n  margin: 0.5rem 0 0;\n}\n.profile-card[_ngcontent-%COMP%] {\n  align-items: flex-start;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-panel);\n  box-shadow: var(--shadow-card);\n  display: flex;\n  gap: 1.25rem;\n  padding: clamp(1.25rem, 3vw, 2rem);\n}\n.profile-avatar[_ngcontent-%COMP%] {\n  align-items: center;\n  background: #fff0ec;\n  border-radius: 50%;\n  color: var(--accent);\n  display: flex;\n  flex: 0 0 3.5rem;\n  font-size: 1.35rem;\n  font-weight: 700;\n  height: 3.5rem;\n  justify-content: center;\n}\n.profile-content[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.profile-heading[_ngcontent-%COMP%] {\n  align-items: flex-start;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  justify-content: space-between;\n}\n.profile-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.2rem;\n  font-weight: 700;\n  margin: 0;\n}\n.edit-button[_ngcontent-%COMP%] {\n  align-items: center;\n  background: var(--color-surface-subtle);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-control);\n  color: var(--accent);\n  cursor: pointer;\n  display: inline-flex;\n  font-size: 0.82rem;\n  font-weight: 700;\n  gap: 0.45rem;\n  padding: 0.6rem 0.8rem;\n}\n.edit-button[_ngcontent-%COMP%]:hover {\n  color: var(--accent-dark);\n  border-color: var(--accent);\n}\n.profile-form[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--line);\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  margin-top: 1.25rem;\n  padding-top: 1.1rem;\n}\n.form-field[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.4rem;\n}\n.form-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 0.8rem;\n  font-weight: 700;\n}\n.form-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-weight: 400;\n}\n.form-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-control);\n  color: var(--ink);\n  font: inherit;\n  font-size: 0.9rem;\n  min-height: 2.75rem;\n  padding: 0.65rem 0.75rem;\n  width: 100%;\n}\n.field-error[_ngcontent-%COMP%], \n.form-error[_ngcontent-%COMP%] {\n  color: #b42318;\n  font-size: 0.78rem;\n  margin: 0;\n}\n.form-error[_ngcontent-%COMP%] {\n  grid-column: 1 / -1;\n}\n.form-actions[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  gap: 0.65rem;\n  grid-column: 1 / -1;\n  justify-content: flex-end;\n}\n.form-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  border: 1px solid transparent;\n  border-radius: var(--radius-control);\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  min-height: 2.5rem;\n  padding: 0.55rem 0.9rem;\n}\n.form-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  cursor: wait;\n  opacity: 0.65;\n}\n.cancel-button[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border-color: var(--line) !important;\n  color: var(--ink);\n}\n.save-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  color: #fff;\n}\n.save-button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent);\n}\n.profile-details[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--line);\n  display: grid;\n  gap: 1rem 2rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  margin: 1.25rem 0 0;\n  padding-top: 1.1rem;\n}\n.profile-details[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.72rem;\n  font-weight: 700;\n  margin-bottom: 0.25rem;\n  text-transform: uppercase;\n}\n.profile-details[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 0.9rem;\n  margin: 0;\n  overflow-wrap: anywhere;\n}\n.account-section[_ngcontent-%COMP%] {\n  margin-top: 2.5rem;\n}\n.section-heading[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n}\n.section-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-family: var(--font-body);\n  font-size: 1.2rem;\n  font-weight: 700;\n}\n.account-links[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.account-link-card[_ngcontent-%COMP%] {\n  align-items: center;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-panel);\n  color: var(--ink);\n  display: flex;\n  gap: 1rem;\n  min-height: 116px;\n  padding: 1.25rem;\n  text-decoration: none;\n  transition:\n    border-color 0.2s ease,\n    box-shadow 0.2s ease,\n    transform 0.2s ease;\n}\n.account-link-card[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  box-shadow: var(--shadow-card);\n  color: var(--ink);\n  transform: translateY(-2px);\n}\n.account-link-icon[_ngcontent-%COMP%] {\n  align-items: center;\n  background: var(--color-surface-subtle);\n  border-radius: var(--radius-control);\n  color: var(--accent);\n  display: flex;\n  flex: 0 0 2.75rem;\n  font-size: 1.1rem;\n  height: 2.75rem;\n  justify-content: center;\n}\n.account-link-copy[_ngcontent-%COMP%] {\n  display: grid;\n  flex: 1;\n  gap: 0.3rem;\n}\n.account-link-copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.92rem;\n}\n.account-link-copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.78rem;\n  line-height: 1.5;\n}\n.account-link-arrow[_ngcontent-%COMP%] {\n  color: var(--muted);\n}\n.account-state[_ngcontent-%COMP%] {\n  align-items: center;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-panel);\n  color: var(--muted);\n  display: flex;\n  flex-direction: column;\n  margin: 2rem auto;\n  max-width: 520px;\n  padding: 2rem 1.5rem;\n  text-align: center;\n}\n.account-state[_ngcontent-%COMP%]    > i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 1.75rem;\n  margin-bottom: 0.75rem;\n}\n.account-state[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: var(--ink);\n  font-size: 1.1rem;\n  font-weight: 700;\n}\n.account-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n}\n.retry-button[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border: 0;\n  border-radius: var(--radius-control);\n  color: white;\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.65rem 1rem;\n}\n.retry-button[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n}\n@media (max-width: 640px) {\n  .profile-card[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .profile-details[_ngcontent-%COMP%], \n   .account-links[_ngcontent-%COMP%], \n   .profile-form[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .profile-heading[_ngcontent-%COMP%] {\n    align-items: center;\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=account.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Account, [{
    type: Component,
    args: [{ selector: "app-account", imports: [ReactiveFormsModule, RouterLink], template: `<main class="account-page container py-4 py-lg-5">\r
  <button type="button" class="back-button" (click)="goBack()">\r
    <i class="bi bi-arrow-left" aria-hidden="true"></i>\r
    Back\r
  </button>\r
\r
  <header class="account-heading">\r
    <p class="eyebrow">Your account</p>\r
    <h1>Account overview</h1>\r
    <p>Manage your personal information, orders, and delivery addresses.</p>\r
  </header>\r
\r
  @if (auth.user(); as user) {\r
    <section class="profile-card" aria-labelledby="profile-title">\r
      <div class="profile-avatar" aria-hidden="true">\r
        {{ user.name.charAt(0).toUpperCase() }}\r
      </div>\r
      <div class="profile-content">\r
        <div class="profile-heading">\r
          <div>\r
            <p class="eyebrow">Personal information</p>\r
            <h2 id="profile-title">{{ user.name }}</h2>\r
          </div>\r
          @if (!editing()) {\r
            <button type="button" class="edit-button" (click)="startEditing()">\r
              <i class="bi bi-pencil" aria-hidden="true"></i>\r
              Edit details\r
            </button>\r
          }\r
        </div>\r
\r
        @if (editing()) {\r
          <form class="profile-form" [formGroup]="form" (ngSubmit)="saveProfile()" novalidate>\r
            @if (formError()) {\r
              <p class="form-error" role="alert">{{ formError() }}</p>\r
            }\r
\r
            <div class="form-field">\r
              <label for="profile-name">Full name</label>\r
              <input id="profile-name" type="text" formControlName="name" autocomplete="name" />\r
              @if (form.controls.name.touched && form.controls.name.hasError('required')) {\r
                <small class="field-error">Name is required.</small>\r
              } @else if (form.controls.name.touched && form.controls.name.hasError('maxlength')) {\r
                <small class="field-error">Name must be 255 characters or fewer.</small>\r
              } @else if (serverError('name')) {\r
                <small class="field-error">{{ serverError('name') }}</small>\r
              }\r
            </div>\r
\r
            <div class="form-field">\r
              <label for="profile-email">Email address</label>\r
              <input id="profile-email" type="email" formControlName="email" autocomplete="email" />\r
              @if (form.controls.email.touched && form.controls.email.hasError('required')) {\r
                <small class="field-error">Email address is required.</small>\r
              } @else if (form.controls.email.touched && form.controls.email.hasError('email')) {\r
                <small class="field-error">Enter a valid email address.</small>\r
              } @else if (form.controls.email.touched && form.controls.email.hasError('maxlength')) {\r
                <small class="field-error">Email address must be 255 characters or fewer.</small>\r
              } @else if (serverError('email')) {\r
                <small class="field-error">{{ serverError('email') }}</small>\r
              }\r
            </div>\r
\r
            <div class="form-field">\r
              <label for="profile-phone">Phone number <span>(optional)</span></label>\r
              <input id="profile-phone" type="tel" formControlName="phone" autocomplete="tel" />\r
              @if (form.controls.phone.touched && form.controls.phone.hasError('pattern')) {\r
                <small class="field-error">Enter a valid phone number.</small>\r
              } @else if (serverError('phone')) {\r
                <small class="field-error">{{ serverError('phone') }}</small>\r
              }\r
            </div>\r
\r
            <div class="form-actions">\r
              <button type="button" class="cancel-button" [disabled]="saving()" (click)="cancelEditing()">\r
                Cancel\r
              </button>\r
              <button type="submit" class="save-button" [disabled]="saving()">\r
                {{ saving() ? 'Saving...' : 'Save changes' }}\r
              </button>\r
            </div>\r
          </form>\r
        } @else {\r
          <dl class="profile-details">\r
            <div>\r
              <dt>Email address</dt>\r
              <dd>{{ user.email }}</dd>\r
            </div>\r
            <div>\r
              <dt>Phone number</dt>\r
              <dd>{{ user.phone || 'Not added yet' }}</dd>\r
            </div>\r
          </dl>\r
        }\r
      </div>\r
    </section>\r
\r
    <section class="account-section" aria-labelledby="account-links-title">\r
      <div class="section-heading">\r
        <div>\r
          <p class="eyebrow">Quick access</p>\r
          <h2 id="account-links-title">Your shopping information</h2>\r
        </div>\r
      </div>\r
\r
      <div class="account-links">\r
        <a routerLink="/orders" class="account-link-card">\r
          <span class="account-link-icon"><i class="bi bi-receipt"></i></span>\r
          <span class="account-link-copy">\r
            <strong>Order history</strong>\r
            <small>View orders, payment status, and delivery progress.</small>\r
          </span>\r
          <i class="bi bi-arrow-right account-link-arrow" aria-hidden="true"></i>\r
        </a>\r
\r
        <a routerLink="/account/addresses" class="account-link-card">\r
          <span class="account-link-icon"><i class="bi bi-geo-alt"></i></span>\r
          <span class="account-link-copy">\r
            <strong>Delivery addresses</strong>\r
            <small>Manage saved locations and your default address.</small>\r
          </span>\r
          <i class="bi bi-arrow-right account-link-arrow" aria-hidden="true"></i>\r
        </a>\r
      </div>\r
    </section>\r
  } @else if (loading()) {\r
    <p class="account-state" role="status">Loading your account...</p>\r
  } @else {\r
    <section class="account-state" role="alert">\r
      <i class="bi bi-person-exclamation" aria-hidden="true"></i>\r
      <h2>We couldn't load your account</h2>\r
      <p>{{ loadError() || 'Please try again.' }}</p>\r
      <button type="button" class="retry-button" (click)="loadProfile()">Try again</button>\r
    </section>\r
  }\r
</main>\r
`, styles: ["/* src/app/account/account.css */\n.account-page {\n  max-width: 1000px;\n  min-height: 60vh;\n}\n.account-heading {\n  margin-bottom: 1.75rem;\n}\n.eyebrow {\n  color: var(--accent);\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.14em;\n  margin: 0 0 0.45rem;\n  text-transform: uppercase;\n}\n.account-heading h1,\n.section-heading h2 {\n  color: var(--ink);\n  font-family: var(--font-display);\n  margin: 0;\n}\n.account-heading h1 {\n  font-size: clamp(2rem, 4vw, 2.8rem);\n}\n.account-heading > p:last-child {\n  color: var(--muted);\n  margin: 0.5rem 0 0;\n}\n.profile-card {\n  align-items: flex-start;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-panel);\n  box-shadow: var(--shadow-card);\n  display: flex;\n  gap: 1.25rem;\n  padding: clamp(1.25rem, 3vw, 2rem);\n}\n.profile-avatar {\n  align-items: center;\n  background: #fff0ec;\n  border-radius: 50%;\n  color: var(--accent);\n  display: flex;\n  flex: 0 0 3.5rem;\n  font-size: 1.35rem;\n  font-weight: 700;\n  height: 3.5rem;\n  justify-content: center;\n}\n.profile-content {\n  flex: 1;\n  min-width: 0;\n}\n.profile-heading {\n  align-items: flex-start;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  justify-content: space-between;\n}\n.profile-heading h2 {\n  color: var(--ink);\n  font-size: 1.2rem;\n  font-weight: 700;\n  margin: 0;\n}\n.edit-button {\n  align-items: center;\n  background: var(--color-surface-subtle);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-control);\n  color: var(--accent);\n  cursor: pointer;\n  display: inline-flex;\n  font-size: 0.82rem;\n  font-weight: 700;\n  gap: 0.45rem;\n  padding: 0.6rem 0.8rem;\n}\n.edit-button:hover {\n  color: var(--accent-dark);\n  border-color: var(--accent);\n}\n.profile-form {\n  border-top: 1px solid var(--line);\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  margin-top: 1.25rem;\n  padding-top: 1.1rem;\n}\n.form-field {\n  display: grid;\n  gap: 0.4rem;\n}\n.form-field label {\n  color: var(--ink);\n  font-size: 0.8rem;\n  font-weight: 700;\n}\n.form-field label span {\n  color: var(--muted);\n  font-weight: 400;\n}\n.form-field input {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-control);\n  color: var(--ink);\n  font: inherit;\n  font-size: 0.9rem;\n  min-height: 2.75rem;\n  padding: 0.65rem 0.75rem;\n  width: 100%;\n}\n.field-error,\n.form-error {\n  color: #b42318;\n  font-size: 0.78rem;\n  margin: 0;\n}\n.form-error {\n  grid-column: 1 / -1;\n}\n.form-actions {\n  align-items: center;\n  display: flex;\n  gap: 0.65rem;\n  grid-column: 1 / -1;\n  justify-content: flex-end;\n}\n.form-actions button {\n  border: 1px solid transparent;\n  border-radius: var(--radius-control);\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  min-height: 2.5rem;\n  padding: 0.55rem 0.9rem;\n}\n.form-actions button:disabled {\n  cursor: wait;\n  opacity: 0.65;\n}\n.cancel-button {\n  background: var(--surface);\n  border-color: var(--line) !important;\n  color: var(--ink);\n}\n.save-button {\n  background: var(--ink);\n  color: #fff;\n}\n.save-button:hover:not(:disabled) {\n  background: var(--accent);\n}\n.profile-details {\n  border-top: 1px solid var(--line);\n  display: grid;\n  gap: 1rem 2rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  margin: 1.25rem 0 0;\n  padding-top: 1.1rem;\n}\n.profile-details dt {\n  color: var(--muted);\n  font-size: 0.72rem;\n  font-weight: 700;\n  margin-bottom: 0.25rem;\n  text-transform: uppercase;\n}\n.profile-details dd {\n  color: var(--ink);\n  font-size: 0.9rem;\n  margin: 0;\n  overflow-wrap: anywhere;\n}\n.account-section {\n  margin-top: 2.5rem;\n}\n.section-heading {\n  margin-bottom: 1rem;\n}\n.section-heading h2 {\n  font-family: var(--font-body);\n  font-size: 1.2rem;\n  font-weight: 700;\n}\n.account-links {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.account-link-card {\n  align-items: center;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-panel);\n  color: var(--ink);\n  display: flex;\n  gap: 1rem;\n  min-height: 116px;\n  padding: 1.25rem;\n  text-decoration: none;\n  transition:\n    border-color 0.2s ease,\n    box-shadow 0.2s ease,\n    transform 0.2s ease;\n}\n.account-link-card:hover {\n  border-color: var(--accent);\n  box-shadow: var(--shadow-card);\n  color: var(--ink);\n  transform: translateY(-2px);\n}\n.account-link-icon {\n  align-items: center;\n  background: var(--color-surface-subtle);\n  border-radius: var(--radius-control);\n  color: var(--accent);\n  display: flex;\n  flex: 0 0 2.75rem;\n  font-size: 1.1rem;\n  height: 2.75rem;\n  justify-content: center;\n}\n.account-link-copy {\n  display: grid;\n  flex: 1;\n  gap: 0.3rem;\n}\n.account-link-copy strong {\n  font-size: 0.92rem;\n}\n.account-link-copy small {\n  color: var(--muted);\n  font-size: 0.78rem;\n  line-height: 1.5;\n}\n.account-link-arrow {\n  color: var(--muted);\n}\n.account-state {\n  align-items: center;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-panel);\n  color: var(--muted);\n  display: flex;\n  flex-direction: column;\n  margin: 2rem auto;\n  max-width: 520px;\n  padding: 2rem 1.5rem;\n  text-align: center;\n}\n.account-state > i {\n  color: var(--accent);\n  font-size: 1.75rem;\n  margin-bottom: 0.75rem;\n}\n.account-state h2 {\n  color: var(--ink);\n  font-size: 1.1rem;\n  font-weight: 700;\n}\n.account-state p {\n  font-size: 0.85rem;\n}\n.retry-button {\n  background: var(--ink);\n  border: 0;\n  border-radius: var(--radius-control);\n  color: white;\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.65rem 1rem;\n}\n.retry-button:hover {\n  background: var(--accent);\n}\n@media (max-width: 640px) {\n  .profile-card {\n    flex-direction: column;\n  }\n  .profile-details,\n  .account-links,\n  .profile-form {\n    grid-template-columns: 1fr;\n  }\n  .profile-heading {\n    align-items: center;\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=account.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Account, { className: "Account", filePath: "src/app/account/account.ts", lineNumber: 17 });
})();

// src/app/wishlist/wishlist.ts
var _c06 = (a0) => ["/product", a0];
var _forTrack010 = ($index, $item) => $item.id;
function Wishlist_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 3);
    \u0275\u0275text(1, "Loading your wishlist...");
    \u0275\u0275elementEnd();
  }
}
function Wishlist_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorMessage());
  }
}
function Wishlist_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275element(1, "i", 7);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Your wishlist is empty.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "a", 8);
    \u0275\u0275text(5, "Browse products");
    \u0275\u0275elementEnd()();
  }
}
function Wishlist_Conditional_9_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 11);
  }
  if (rf & 2) {
    const product_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", product_r3.main_image, \u0275\u0275sanitizeUrl)("alt", product_r3.name);
  }
}
function Wishlist_Conditional_9_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 12);
    \u0275\u0275text(1, "No image");
    \u0275\u0275elementEnd();
  }
}
function Wishlist_Conditional_9_For_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currency");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, product_r3.price));
  }
}
function Wishlist_Conditional_9_For_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 17);
    \u0275\u0275text(1, "Out of stock");
    \u0275\u0275elementEnd();
  }
}
function Wishlist_Conditional_9_For_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 18);
    \u0275\u0275text(1, "Low stock");
    \u0275\u0275elementEnd();
  }
}
function Wishlist_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "a", 10);
    \u0275\u0275conditionalCreate(2, Wishlist_Conditional_9_For_2_Conditional_2_Template, 1, 2, "img", 11)(3, Wishlist_Conditional_9_For_2_Conditional_3_Template, 2, 0, "span", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 13)(5, "a", 14);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 15)(8, "strong");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, Wishlist_Conditional_9_For_2_Conditional_11_Template, 3, 3, "span", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(12, Wishlist_Conditional_9_For_2_Conditional_12_Template, 2, 0, "span", 17)(13, Wishlist_Conditional_9_For_2_Conditional_13_Template, 2, 0, "span", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 19)(15, "button", 20);
    \u0275\u0275listener("click", function Wishlist_Conditional_9_For_2_Template_button_click_15_listener() {
      const product_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.moveToCart(product_r3));
    });
    \u0275\u0275text(16, " Move to cart ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 21);
    \u0275\u0275listener("click", function Wishlist_Conditional_9_For_2_Template_button_click_17_listener() {
      const product_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.remove(product_r3));
    });
    \u0275\u0275text(18, " Remove ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const product_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(11, _c06, product_r3.slug));
    \u0275\u0275advance();
    \u0275\u0275conditional(product_r3.main_image ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(13, _c06, product_r3.slug));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(product_r3.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 9, product_r3.current_price));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(product_r3.on_sale ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(product_r3.stock_status === "out_of_stock" ? 12 : product_r3.stock_status === "low_stock" ? 13 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", product_r3.stock_status === "out_of_stock" || ctx_r0.busyId() !== null);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.busyId() !== null);
  }
}
function Wishlist_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275repeaterCreate(1, Wishlist_Conditional_9_For_2_Template, 19, 15, "div", 9, _forTrack010);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.wishlist.products());
  }
}
var Wishlist = class _Wishlist {
  cart = inject(CartStore);
  wishlist = inject(WishlistStore);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  busyId = signal(null, ...ngDevMode ? [{ debugName: "busyId" }] : []);
  // the product being moved or removed
  ngOnInit() {
    this.wishlist.loadProducts().pipe(finalize(() => this.loading.set(false))).subscribe({
      error: (err) => this.errorMessage.set(apiErrorMessage(err))
    });
  }
  // Remove one product from the wishlist
  remove(product) {
    if (this.busyId() !== null) {
      return;
    }
    this.busyId.set(product.id);
    this.wishlist.remove(product.id).subscribe({
      next: () => {
        this.busyId.set(null);
        showToast("success", "Removed from your wishlist");
      },
      error: (err) => {
        this.busyId.set(null);
        showToast("error", apiErrorMessage(err));
      }
    });
  }
  // Add to the cart, and only then take it off the wishlist
  moveToCart(product) {
    if (this.busyId() !== null) {
      return;
    }
    this.busyId.set(product.id);
    this.cart.add(product).subscribe({
      next: () => {
        this.wishlist.remove(product.id).subscribe({
          next: () => {
            this.busyId.set(null);
            showToast("success", "Moved to your cart");
          },
          error: () => {
            this.busyId.set(null);
            showToast("error", "Added to your cart, but it could not be removed from the wishlist.");
          }
        });
      },
      error: (err) => {
        this.busyId.set(null);
        showToast("error", this.cart.errorMessage(err));
      }
    });
  }
  static \u0275fac = function Wishlist_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Wishlist)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Wishlist, selectors: [["app-wishlist"]], decls: 10, vars: 2, consts: [[1, "container", "wishlist-page"], [1, "wishlist-heading"], [1, "count-text"], [1, "state-text"], [1, "state-text", "error"], [1, "empty-box"], [1, "wishlist-list"], [1, "bi", "bi-heart"], ["routerLink", "/product-page", 1, "shop-link"], [1, "wishlist-row"], [1, "row-image", 3, "routerLink"], [3, "src", "alt"], [1, "no-image"], [1, "row-info"], [1, "row-name", 3, "routerLink"], [1, "row-price"], [1, "old-price"], [1, "stock-badge", "out"], [1, "stock-badge", "low"], [1, "row-actions"], ["type", "button", 1, "move-button", 3, "click", "disabled"], ["type", "button", 1, "remove-button", 3, "click", "disabled"]], template: function Wishlist_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h1");
      \u0275\u0275text(3, "My wishlist");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "span", 2);
      \u0275\u0275text(5);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(6, Wishlist_Conditional_6_Template, 2, 0, "p", 3)(7, Wishlist_Conditional_7_Template, 2, 1, "p", 4)(8, Wishlist_Conditional_8_Template, 6, 0, "div", 5)(9, Wishlist_Conditional_9_Template, 3, 0, "div", 6);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1("", ctx.wishlist.products().length, " product(s)");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading() ? 6 : ctx.errorMessage() ? 7 : ctx.wishlist.products().length === 0 ? 8 : 9);
    }
  }, dependencies: [RouterLink, CurrencyPipe], styles: ["\n\n.wishlist-page[_ngcontent-%COMP%] {\n  max-width: 900px;\n  padding-bottom: 3rem;\n  padding-top: 2rem;\n}\n.wishlist-heading[_ngcontent-%COMP%] {\n  align-items: baseline;\n  display: flex;\n  gap: 1rem;\n  margin-bottom: 1.5rem;\n}\n.wishlist-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.7rem;\n  margin: 0;\n}\n.count-text[_ngcontent-%COMP%] {\n  color: #6b7280;\n  font-size: 0.88rem;\n}\n.state-text[_ngcontent-%COMP%] {\n  color: #6b7280;\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n.empty-box[_ngcontent-%COMP%] {\n  color: #6b7280;\n  padding: 3rem 0;\n  text-align: center;\n}\n.empty-box[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 2.4rem;\n  margin-bottom: 0.6rem;\n}\n.shop-link[_ngcontent-%COMP%] {\n  color: #111827;\n  font-weight: 700;\n}\n.wishlist-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.9rem;\n}\n.wishlist-row[_ngcontent-%COMP%] {\n  align-items: center;\n  background: white;\n  border: 1px solid #e5e7eb;\n  border-radius: 14px;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  padding: 0.9rem;\n}\n.row-image[_ngcontent-%COMP%] {\n  align-items: center;\n  background: #f3f4f6;\n  border-radius: 10px;\n  display: flex;\n  flex-shrink: 0;\n  height: 84px;\n  justify-content: center;\n  overflow: hidden;\n  width: 84px;\n}\n.row-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  height: 100%;\n  object-fit: cover;\n  width: 100%;\n}\n.no-image[_ngcontent-%COMP%] {\n  color: #9ca3af;\n  font-size: 0.7rem;\n}\n.row-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 160px;\n}\n.row-name[_ngcontent-%COMP%] {\n  color: #111827;\n  display: block;\n  font-weight: 700;\n  margin-bottom: 0.25rem;\n  text-decoration: none;\n}\n.row-price[_ngcontent-%COMP%] {\n  align-items: baseline;\n  display: flex;\n  gap: 0.5rem;\n}\n.old-price[_ngcontent-%COMP%] {\n  color: #9ca3af;\n  font-size: 0.85rem;\n  text-decoration: line-through;\n}\n.stock-badge[_ngcontent-%COMP%] {\n  border-radius: 999px;\n  display: inline-block;\n  font-size: 0.68rem;\n  font-weight: 700;\n  margin-top: 0.4rem;\n  padding: 0.2rem 0.6rem;\n  text-transform: uppercase;\n}\n.stock-badge.out[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n.stock-badge.low[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #92400e;\n}\n.row-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.6rem;\n}\n.move-button[_ngcontent-%COMP%] {\n  background: #111827;\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.6rem 1rem;\n}\n.remove-button[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid #d1d5db;\n  border-radius: 8px;\n  color: #374151;\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.6rem 1rem;\n}\n.move-button[_ngcontent-%COMP%]:disabled, \n.remove-button[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n/*# sourceMappingURL=wishlist.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Wishlist, [{
    type: Component,
    args: [{ selector: "app-wishlist", imports: [CurrencyPipe, RouterLink], template: `<div class="container wishlist-page">\r
  <div class="wishlist-heading">\r
    <h1>My wishlist</h1>\r
    <span class="count-text">{{ wishlist.products().length }} product(s)</span>\r
  </div>\r
\r
  @if (loading()) {\r
    <p class="state-text">Loading your wishlist...</p>\r
  } @else if (errorMessage()) {\r
    <p class="state-text error">{{ errorMessage() }}</p>\r
  } @else if (wishlist.products().length === 0) {\r
    <div class="empty-box">\r
      <i class="bi bi-heart"></i>\r
      <p>Your wishlist is empty.</p>\r
      <a routerLink="/product-page" class="shop-link">Browse products</a>\r
    </div>\r
  } @else {\r
    <div class="wishlist-list">\r
      @for (product of wishlist.products(); track product.id) {\r
        <div class="wishlist-row">\r
          <a [routerLink]="['/product', product.slug]" class="row-image">\r
            @if (product.main_image) {\r
              <img [src]="product.main_image" [alt]="product.name" />\r
            } @else {\r
              <span class="no-image">No image</span>\r
            }\r
          </a>\r
\r
          <div class="row-info">\r
            <a [routerLink]="['/product', product.slug]" class="row-name">{{ product.name }}</a>\r
            <div class="row-price">\r
              <strong>{{ product.current_price | currency }}</strong>\r
              @if (product.on_sale) {\r
                <span class="old-price">{{ product.price | currency }}</span>\r
              }\r
            </div>\r
            @if (product.stock_status === 'out_of_stock') {\r
              <span class="stock-badge out">Out of stock</span>\r
            } @else if (product.stock_status === 'low_stock') {\r
              <span class="stock-badge low">Low stock</span>\r
            }\r
          </div>\r
\r
          <div class="row-actions">\r
            <button\r
              type="button"\r
              class="move-button"\r
              [disabled]="product.stock_status === 'out_of_stock' || busyId() !== null"\r
              (click)="moveToCart(product)"\r
            >\r
              Move to cart\r
            </button>\r
            <button\r
              type="button"\r
              class="remove-button"\r
              [disabled]="busyId() !== null"\r
              (click)="remove(product)"\r
            >\r
              Remove\r
            </button>\r
          </div>\r
        </div>\r
      }\r
    </div>\r
  }\r
</div>`, styles: ["/* src/app/wishlist/wishlist.css */\n.wishlist-page {\n  max-width: 900px;\n  padding-bottom: 3rem;\n  padding-top: 2rem;\n}\n.wishlist-heading {\n  align-items: baseline;\n  display: flex;\n  gap: 1rem;\n  margin-bottom: 1.5rem;\n}\n.wishlist-heading h1 {\n  font-size: 1.7rem;\n  margin: 0;\n}\n.count-text {\n  color: #6b7280;\n  font-size: 0.88rem;\n}\n.state-text {\n  color: #6b7280;\n  padding: 2.5rem 0;\n  text-align: center;\n}\n.state-text.error {\n  color: #c0392b;\n}\n.empty-box {\n  color: #6b7280;\n  padding: 3rem 0;\n  text-align: center;\n}\n.empty-box i {\n  display: block;\n  font-size: 2.4rem;\n  margin-bottom: 0.6rem;\n}\n.shop-link {\n  color: #111827;\n  font-weight: 700;\n}\n.wishlist-list {\n  display: flex;\n  flex-direction: column;\n  gap: 0.9rem;\n}\n.wishlist-row {\n  align-items: center;\n  background: white;\n  border: 1px solid #e5e7eb;\n  border-radius: 14px;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  padding: 0.9rem;\n}\n.row-image {\n  align-items: center;\n  background: #f3f4f6;\n  border-radius: 10px;\n  display: flex;\n  flex-shrink: 0;\n  height: 84px;\n  justify-content: center;\n  overflow: hidden;\n  width: 84px;\n}\n.row-image img {\n  height: 100%;\n  object-fit: cover;\n  width: 100%;\n}\n.no-image {\n  color: #9ca3af;\n  font-size: 0.7rem;\n}\n.row-info {\n  flex: 1;\n  min-width: 160px;\n}\n.row-name {\n  color: #111827;\n  display: block;\n  font-weight: 700;\n  margin-bottom: 0.25rem;\n  text-decoration: none;\n}\n.row-price {\n  align-items: baseline;\n  display: flex;\n  gap: 0.5rem;\n}\n.old-price {\n  color: #9ca3af;\n  font-size: 0.85rem;\n  text-decoration: line-through;\n}\n.stock-badge {\n  border-radius: 999px;\n  display: inline-block;\n  font-size: 0.68rem;\n  font-weight: 700;\n  margin-top: 0.4rem;\n  padding: 0.2rem 0.6rem;\n  text-transform: uppercase;\n}\n.stock-badge.out {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n.stock-badge.low {\n  background: #fef3c7;\n  color: #92400e;\n}\n.row-actions {\n  display: flex;\n  gap: 0.6rem;\n}\n.move-button {\n  background: #111827;\n  border: 0;\n  border-radius: 8px;\n  color: white;\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.6rem 1rem;\n}\n.remove-button {\n  background: transparent;\n  border: 1px solid #d1d5db;\n  border-radius: 8px;\n  color: #374151;\n  cursor: pointer;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 0.6rem 1rem;\n}\n.move-button:disabled,\n.remove-button:disabled {\n  cursor: not-allowed;\n  opacity: 0.5;\n}\n/*# sourceMappingURL=wishlist.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Wishlist, { className: "Wishlist", filePath: "src/app/wishlist/wishlist.ts", lineNumber: 17 });
})();

// src/app/app.routes.ts
var routes = [
  { path: "cart", component: cart },
  { path: "", component: Home },
  { path: "contact", component: Contact },
  { path: "product-page", component: ProductPage },
  { path: "product/:slug", component: ProductDetail },
  { path: "login", component: Login },
  { path: "register", component: Register },
  { path: "account", component: Account, canActivate: [authGuard] },
  { path: "account/addresses", component: Addresses, canActivate: [authGuard] },
  { path: "checkout", component: Checkout, canActivate: [authGuard] },
  { path: "orders", component: Orders, canActivate: [authGuard] },
  { path: "orders/:id", component: OrderDetail, canActivate: [authGuard] },
  { path: "wishlist", component: Wishlist, canActivate: [authGuard] },
  {
    path: "admin",
    loadChildren: () => import("./chunk-4SZZNLBT.js").then((m) => m.ADMIN_ROUTES)
  }
];

// src/app/footer/footer.ts
var Footer = class _Footer {
  currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  static \u0275fac = function Footer_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Footer)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Footer, selectors: [["app-footer"]], decls: 39, vars: 1, consts: [[1, "footer"], [1, "container"], [1, "footer-main"], [1, "footer-brand"], ["routerLink", "/", 1, "footer-logo"], ["aria-label", "Shop", 1, "footer-links"], ["routerLink", "/"], ["routerLink", "/product-page"], ["routerLink", "/cart"], ["aria-label", "Customer support", 1, "footer-links"], ["routerLink", "/contact"], ["routerLink", "/orders"], ["routerLink", "/account/addresses"], [1, "footer-contact"], ["routerLink", "/contact", 1, "footer-contact-link"], [1, "bi", "bi-arrow-up-right"], [1, "footer-bottom"]], template: function Footer_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "footer", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "a", 4);
      \u0275\u0275text(5, "Scott Shop");
      \u0275\u0275elementStart(6, "span");
      \u0275\u0275text(7, ".");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "p");
      \u0275\u0275text(9, "Thoughtful finds for everyday living.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(10, "nav", 5)(11, "h2");
      \u0275\u0275text(12, "Explore");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "a", 6);
      \u0275\u0275text(14, "Home");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "a", 7);
      \u0275\u0275text(16, "All products");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "a", 8);
      \u0275\u0275text(18, "Shopping cart");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(19, "nav", 9)(20, "h2");
      \u0275\u0275text(21, "Need help?");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "a", 10);
      \u0275\u0275text(23, "Contact us");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "a", 11);
      \u0275\u0275text(25, "Your orders");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "a", 12);
      \u0275\u0275text(27, "Saved addresses");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(28, "div", 13)(29, "h2");
      \u0275\u0275text(30, "Here to help");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "p");
      \u0275\u0275text(32, "Questions about a product or order? Get in touch with our team.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "a", 14);
      \u0275\u0275text(34, " Visit contact page ");
      \u0275\u0275element(35, "i", 15);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(36, "div", 16)(37, "p");
      \u0275\u0275text(38);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(38);
      \u0275\u0275textInterpolate1("\xA9 ", ctx.currentYear, " Scott Shop. All rights reserved.");
    }
  }, dependencies: [RouterLink], styles: ["\n\n.footer[_ngcontent-%COMP%] {\n  background: var(--ink);\n  color: white;\n  margin-top: 4rem;\n  padding: 3.5rem 0 1.25rem;\n}\n.footer-main[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 2rem;\n  grid-template-columns: minmax(0, 1.4fr) repeat(3, minmax(0, 1fr));\n  padding-bottom: 2.5rem;\n}\n.footer-logo[_ngcontent-%COMP%] {\n  color: white;\n  font-family: var(--font-display);\n  font-size: 1.6rem;\n  font-weight: 700;\n  text-decoration: none;\n}\n.footer-logo[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--accent);\n}\n.footer-brand[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], \n.footer-contact[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #c1c8d3;\n  font-size: 0.88rem;\n  line-height: 1.7;\n  margin: 0.75rem 0 0;\n  max-width: 290px;\n}\n.footer-links[_ngcontent-%COMP%], \n.footer-contact[_ngcontent-%COMP%] {\n  align-content: start;\n  display: grid;\n  gap: 0.7rem;\n}\n.footer-links[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], \n.footer-contact[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: white;\n  font-family: var(--font-body);\n  font-size: 0.8rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  margin: 0 0 0.35rem;\n  text-transform: uppercase;\n}\n.footer-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], \n.footer-contact-link[_ngcontent-%COMP%] {\n  color: #c1c8d3;\n  font-size: 0.85rem;\n  text-decoration: none;\n  transition: color 0.2s ease;\n}\n.footer-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, \n.footer-contact-link[_ngcontent-%COMP%]:hover {\n  color: white;\n}\n.footer-contact[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.footer-contact-link[_ngcontent-%COMP%] {\n  align-items: center;\n  color: #ffc6b8;\n  display: inline-flex;\n  gap: 0.4rem;\n  font-weight: 700;\n  margin-top: 0.2rem;\n}\n.footer-bottom[_ngcontent-%COMP%] {\n  border-top: 1px solid rgb(255 255 255 / 0.16);\n  color: #c1c8d3;\n  font-size: 0.78rem;\n  padding-top: 1.25rem;\n  text-align: center;\n}\n.footer-bottom[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n@media (max-width: 767px) {\n  .footer-main[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 2rem 1.5rem;\n  }\n}\n@media (max-width: 480px) {\n  .footer[_ngcontent-%COMP%] {\n    padding-top: 2.5rem;\n  }\n  .footer-main[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 1.75rem;\n  }\n}\n/*# sourceMappingURL=footer.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Footer, [{
    type: Component,
    args: [{ selector: "app-footer", imports: [RouterLink], template: '<footer class="footer">\r\n  <div class="container">\r\n    <div class="footer-main">\r\n      <div class="footer-brand">\r\n        <a routerLink="/" class="footer-logo">Scott Shop<span>.</span></a>\r\n        <p>Thoughtful finds for everyday living.</p>\r\n      </div>\r\n\r\n      <nav class="footer-links" aria-label="Shop">\r\n        <h2>Explore</h2>\r\n        <a routerLink="/">Home</a>\r\n        <a routerLink="/product-page">All products</a>\r\n        <a routerLink="/cart">Shopping cart</a>\r\n      </nav>\r\n\r\n      <nav class="footer-links" aria-label="Customer support">\r\n        <h2>Need help?</h2>\r\n        <a routerLink="/contact">Contact us</a>\r\n        <a routerLink="/orders">Your orders</a>\r\n        <a routerLink="/account/addresses">Saved addresses</a>\r\n      </nav>\r\n\r\n      <div class="footer-contact">\r\n        <h2>Here to help</h2>\r\n        <p>Questions about a product or order? Get in touch with our team.</p>\r\n        <a routerLink="/contact" class="footer-contact-link">\r\n          Visit contact page <i class="bi bi-arrow-up-right"></i>\r\n        </a>\r\n      </div>\r\n    </div>\r\n\r\n    <div class="footer-bottom">\r\n      <p>&copy; {{ currentYear }} Scott Shop. All rights reserved.</p>\r\n    </div>\r\n  </div>\r\n</footer>\r\n', styles: ["/* src/app/footer/footer.css */\n.footer {\n  background: var(--ink);\n  color: white;\n  margin-top: 4rem;\n  padding: 3.5rem 0 1.25rem;\n}\n.footer-main {\n  display: grid;\n  gap: 2rem;\n  grid-template-columns: minmax(0, 1.4fr) repeat(3, minmax(0, 1fr));\n  padding-bottom: 2.5rem;\n}\n.footer-logo {\n  color: white;\n  font-family: var(--font-display);\n  font-size: 1.6rem;\n  font-weight: 700;\n  text-decoration: none;\n}\n.footer-logo span {\n  color: var(--accent);\n}\n.footer-brand p,\n.footer-contact p {\n  color: #c1c8d3;\n  font-size: 0.88rem;\n  line-height: 1.7;\n  margin: 0.75rem 0 0;\n  max-width: 290px;\n}\n.footer-links,\n.footer-contact {\n  align-content: start;\n  display: grid;\n  gap: 0.7rem;\n}\n.footer-links h2,\n.footer-contact h2 {\n  color: white;\n  font-family: var(--font-body);\n  font-size: 0.8rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  margin: 0 0 0.35rem;\n  text-transform: uppercase;\n}\n.footer-links a,\n.footer-contact-link {\n  color: #c1c8d3;\n  font-size: 0.85rem;\n  text-decoration: none;\n  transition: color 0.2s ease;\n}\n.footer-links a:hover,\n.footer-contact-link:hover {\n  color: white;\n}\n.footer-contact p {\n  margin: 0;\n}\n.footer-contact-link {\n  align-items: center;\n  color: #ffc6b8;\n  display: inline-flex;\n  gap: 0.4rem;\n  font-weight: 700;\n  margin-top: 0.2rem;\n}\n.footer-bottom {\n  border-top: 1px solid rgb(255 255 255 / 0.16);\n  color: #c1c8d3;\n  font-size: 0.78rem;\n  padding-top: 1.25rem;\n  text-align: center;\n}\n.footer-bottom p {\n  margin: 0;\n}\n@media (max-width: 767px) {\n  .footer-main {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 2rem 1.5rem;\n  }\n}\n@media (max-width: 480px) {\n  .footer {\n    padding-top: 2.5rem;\n  }\n  .footer-main {\n    grid-template-columns: 1fr;\n    gap: 1.75rem;\n  }\n}\n/*# sourceMappingURL=footer.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Footer, { className: "Footer", filePath: "src/app/footer/footer.ts", lineNumber: 10 });
})();

// src/app/navbar/navbar.ts
function Navbar_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 23);
    \u0275\u0275listener("click", function Navbar_Conditional_26_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.search(""));
    });
    \u0275\u0275element(1, "i", 24);
    \u0275\u0275elementEnd();
  }
}
function Navbar_Conditional_27_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.wishlistCount());
  }
}
function Navbar_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 18);
    \u0275\u0275element(1, "i", 25);
    \u0275\u0275conditionalCreate(2, Navbar_Conditional_27_Conditional_2_Template, 2, 1, "span", 26);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.wishlistCount() > 0 ? 2 : -1);
  }
}
function Navbar_Conditional_34_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 30);
  }
  if (rf & 2) {
    const user_r4 = \u0275\u0275nextContext();
    \u0275\u0275property("src", user_r4.avatar, \u0275\u0275sanitizeUrl)("alt", user_r4.name);
  }
}
function Navbar_Conditional_34_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 31);
  }
}
function Navbar_Conditional_34_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, Navbar_Conditional_34_Conditional_1_Conditional_0_Template, 1, 2, "img", 30)(1, Navbar_Conditional_34_Conditional_1_Conditional_1_Template, 1, 0, "i", 31);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const user_r4 = ctx;
    \u0275\u0275conditional(user_r4.avatar ? 0 : 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(user_r4.name);
  }
}
function Navbar_Conditional_34_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 31);
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2, "Account");
    \u0275\u0275elementEnd();
  }
}
function Navbar_Conditional_34_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 28);
    \u0275\u0275text(1, "Admin");
    \u0275\u0275elementEnd();
  }
}
function Navbar_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 27);
    \u0275\u0275conditionalCreate(1, Navbar_Conditional_34_Conditional_1_Template, 4, 2)(2, Navbar_Conditional_34_Conditional_2_Template, 3, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, Navbar_Conditional_34_Conditional_3_Template, 2, 0, "a", 28);
    \u0275\u0275elementStart(4, "button", 29);
    \u0275\u0275listener("click", function Navbar_Conditional_34_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.logout());
    });
    \u0275\u0275text(5, " Logout ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_1_0 = ctx_r1.auth.user()) ? 1 : 2, tmp_1_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.auth.isStaff() ? 3 : -1);
  }
}
function Navbar_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 32);
    \u0275\u0275text(1, "Login");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "a", 33);
    \u0275\u0275text(3, "Register");
    \u0275\u0275elementEnd();
  }
}
var Navbar = class _Navbar {
  cartStore = inject(CartStore);
  router = inject(Router);
  route = inject(ActivatedRoute);
  auth = inject(AuthService);
  cartCount = computed(() => this.cartStore.itemsCount(), ...ngDevMode ? [{ debugName: "cartCount" }] : []);
  wishlistStore = inject(WishlistStore);
  wishlistCount = computed(() => this.wishlistStore.count(), ...ngDevMode ? [{ debugName: "wishlistCount" }] : []);
  searchTerm = "";
  constructor() {
    this.route.queryParamMap.subscribe((params) => {
      this.searchTerm = params.get("search") ?? "";
    });
  }
  search(term) {
    this.searchTerm = term;
    this.router.navigate(["/product-page"], {
      queryParams: term.trim() ? { search: term.trim() } : {}
    });
  }
  // Sign out, then show the empty visitor cart and go back to the home page
  logout() {
    const finish = () => {
      this.cartStore.reset();
      this.router.navigateByUrl("/");
    };
    this.auth.logout().subscribe({ next: finish, error: finish });
  }
  static \u0275fac = function Navbar_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Navbar)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Navbar, selectors: [["app-navbar"]], decls: 36, vars: 5, consts: [[1, "navbar", "navbar-expand-lg", "shop-nav"], [1, "container"], ["routerLink", "/", 1, "navbar-brand"], [1, "brand-mark"], [1, "brand-dot"], ["type", "button", "data-bs-toggle", "collapse", "data-bs-target", "#navbarContent", "aria-controls", "navbarContent", "aria-label", "Toggle navigation", 1, "navbar-toggler"], [1, "navbar-toggler-icon"], ["id", "navbarContent", 1, "collapse", "navbar-collapse"], [1, "navbar-nav", "mx-auto", "mb-2", "mb-lg-0"], [1, "nav-item"], ["routerLink", "/", 1, "nav-link", "menu-link"], ["routerLink", "/product-page", 1, "nav-link", "menu-link"], ["routerLink", "/contact", 1, "nav-link", "menu-link"], [1, "nav-actions", "d-flex", "align-items-center", 3, "submit"], [1, "search-box"], ["aria-hidden", "true", 1, "bi", "bi-search"], ["type", "search", "name", "search", "placeholder", "Search products...", "aria-label", "Search products", 3, "ngModelChange", "ngModel"], ["type", "button", "aria-label", "Clear search", 1, "clear-search"], ["routerLink", "/wishlist", "aria-label", "My wishlist", 1, "wishlist-button"], ["routerLink", "/cart", 1, "cart-button"], [1, "bi", "bi-bag", "me-2"], [1, "cart-count"], [1, "auth-actions"], ["type", "button", "aria-label", "Clear search", 1, "clear-search", 3, "click"], [1, "bi", "bi-x"], [1, "bi", "bi-heart"], [1, "wishlist-count"], ["routerLink", "/account", "routerLinkActive", "active", 1, "auth-button", "account-button"], ["routerLink", "/admin", 1, "auth-button"], ["type", "button", 1, "auth-button", 3, "click"], [1, "account-avatar", 3, "src", "alt"], ["aria-hidden", "true", 1, "bi", "bi-person-circle", "account-icon"], ["routerLink", "/login", 1, "auth-button"], ["routerLink", "/register", 1, "auth-button", "auth-button-primary"]], template: function Navbar_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "nav", 0)(1, "div", 1)(2, "a", 2)(3, "span", 3);
      \u0275\u0275text(4, "S");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "span");
      \u0275\u0275text(6, "Scott Shop");
      \u0275\u0275elementStart(7, "span", 4);
      \u0275\u0275text(8, ".");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(9, "button", 5);
      \u0275\u0275element(10, "span", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "div", 7)(12, "ul", 8)(13, "li", 9)(14, "a", 10);
      \u0275\u0275text(15, "Home");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "li", 9)(17, "a", 11);
      \u0275\u0275text(18, "Products");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(19, "li", 9)(20, "a", 12);
      \u0275\u0275text(21, "Contact");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(22, "form", 13);
      \u0275\u0275listener("submit", function Navbar_Template_form_submit_22_listener($event) {
        return $event.preventDefault();
      });
      \u0275\u0275elementStart(23, "label", 14);
      \u0275\u0275element(24, "i", 15);
      \u0275\u0275elementStart(25, "input", 16);
      \u0275\u0275listener("ngModelChange", function Navbar_Template_input_ngModelChange_25_listener($event) {
        return ctx.search($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(26, Navbar_Conditional_26_Template, 2, 0, "button", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(27, Navbar_Conditional_27_Template, 3, 1, "a", 18);
      \u0275\u0275elementStart(28, "a", 19);
      \u0275\u0275element(29, "i", 20);
      \u0275\u0275text(30, "Cart ");
      \u0275\u0275elementStart(31, "span", 21);
      \u0275\u0275text(32);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(33, "div", 22);
      \u0275\u0275conditionalCreate(34, Navbar_Conditional_34_Template, 6, 2)(35, Navbar_Conditional_35_Template, 4, 0);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(25);
      \u0275\u0275property("ngModel", ctx.searchTerm);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.searchTerm ? 26 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.auth.isLoggedIn() ? 27 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.cartCount());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.auth.isLoggedIn() ? 34 : 35);
    }
  }, dependencies: [RouterModule, RouterLink, RouterLinkActive, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm], styles: ["\n\n.shop-nav[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  z-index: 1030;\n  min-height: 78px;\n  background: rgba(255, 255, 255, 0.94);\n  border-bottom: 1px solid var(--line);\n  -webkit-backdrop-filter: blur(12px);\n  backdrop-filter: blur(12px);\n  animation: _ngcontent-%COMP%_nav-drop 0.55s ease-out both;\n  transition: box-shadow 0.25s ease, background 0.25s ease;\n}\n.shop-nav[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.98);\n  box-shadow: 0 8px 24px rgb(23 32 51 / 0.06);\n}\n@keyframes _ngcontent-%COMP%_nav-drop {\n  from {\n    opacity: 0;\n    transform: translateY(-100%);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.nav-link[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.9rem;\n  font-weight: 600;\n  letter-spacing: 0.02em;\n}\n.navbar-brand[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  font-family: var(--font-display);\n  font-size: 1.65rem;\n  font-weight: 700;\n  gap: 0.55rem;\n  text-decoration: none;\n  transition: color 0.2s ease, transform 0.2s ease;\n}\n.navbar-brand[_ngcontent-%COMP%]:hover {\n  color: var(--accent);\n  transform: translateY(-1px);\n}\n.brand-mark[_ngcontent-%COMP%] {\n  align-items: center;\n  background: var(--accent);\n  border-radius: 12px 12px 12px 3px;\n  color: white;\n  display: inline-flex;\n  font-family: var(--font-body);\n  font-size: 1rem;\n  height: 34px;\n  justify-content: center;\n  width: 34px;\n}\n.brand-dot[_ngcontent-%COMP%] {\n  color: var(--accent);\n}\n.menu-link[_ngcontent-%COMP%] {\n  border-radius: 8px;\n  padding: 0.55rem 1rem !important;\n  transition: background 0.2s ease, color 0.2s ease;\n}\n.menu-link[_ngcontent-%COMP%]:hover {\n  background: #fff0ec;\n  color: var(--accent) !important;\n}\n.nav-actions[_ngcontent-%COMP%] {\n  flex: 1;\n  gap: 0.7rem;\n  justify-content: flex-end;\n}\n.search-box[_ngcontent-%COMP%] {\n  align-items: center;\n  background: #f7f5f0;\n  border: 1px solid transparent;\n  border-radius: 999px;\n  color: var(--muted);\n  display: flex;\n  flex: 1;\n  max-width: 290px;\n  min-width: 190px;\n  padding: 0.55rem 0.9rem;\n  transition:\n    background 0.2s ease,\n    border-color 0.2s ease,\n    box-shadow 0.2s ease;\n}\n.search-box[_ngcontent-%COMP%]:focus-within {\n  background: white;\n  border-color: #f2b5a5;\n  box-shadow: 0 0 0 4px rgb(231 111 81 / 0.1);\n}\n.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 0;\n  color: var(--ink);\n  font-size: 0.78rem;\n  margin-left: 0.55rem;\n  min-width: 0;\n  outline: 0;\n  width: 100%;\n}\n.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: #9299a5;\n}\n.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::-webkit-search-cancel-button, \n.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::-webkit-search-decoration {\n  -webkit-appearance: none;\n  appearance: none;\n}\n.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::-ms-clear {\n  display: none;\n}\n.clear-search[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  color: var(--muted);\n  cursor: pointer;\n  padding: 0;\n}\n.cart-button[_ngcontent-%COMP%] {\n  align-items: center;\n  background: var(--ink);\n  border-radius: 999px;\n  color: white;\n  display: inline-flex;\n  font-size: 0.85rem;\n  font-weight: 600;\n  padding: 0.65rem 0.9rem 0.65rem 1rem;\n  text-decoration: none;\n  transition: background 0.2s ease, box-shadow 0.2s ease;\n}\n.cart-button[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n  box-shadow: 0 6px 14px rgb(231 111 81 / 0.25);\n  color: white;\n}\n.cart-count[_ngcontent-%COMP%] {\n  align-items: center;\n  background: var(--accent);\n  border-radius: 50%;\n  display: inline-flex;\n  font-size: 0.7rem;\n  height: 22px;\n  justify-content: center;\n  margin-left: 0.45rem;\n  width: 22px;\n}\n@media (max-width: 991px) {\n  .nav-actions[_ngcontent-%COMP%] {\n    align-items: stretch !important;\n    flex-direction: column;\n    margin-bottom: 0.75rem;\n  }\n  .search-box[_ngcontent-%COMP%] {\n    max-width: none;\n    width: 100%;\n  }\n  .cart-button[_ngcontent-%COMP%] {\n    justify-content: center;\n  }\n}\n.auth-actions[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  gap: 0.6rem;\n  margin-left: 0.75rem;\n}\n.auth-button[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.5rem 0.85rem;\n  text-decoration: none;\n}\n.account-button[_ngcontent-%COMP%] {\n  align-items: center;\n  display: inline-flex;\n  gap: 0.4rem;\n  max-width: 190px;\n}\n.account-button[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.account-avatar[_ngcontent-%COMP%] {\n  border-radius: 50%;\n  flex: 0 0 1.35rem;\n  height: 1.35rem;\n  object-fit: cover;\n  width: 1.35rem;\n}\n.account-icon[_ngcontent-%COMP%] {\n  font-size: 1rem;\n}\n.auth-button[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  color: var(--accent);\n}\n.auth-button.active[_ngcontent-%COMP%] {\n  background: #fff0ec;\n  border-color: var(--accent);\n  color: var(--accent);\n}\n.auth-button-primary[_ngcontent-%COMP%] {\n  background: var(--ink);\n  border-color: var(--ink);\n  color: white;\n}\n.auth-button-primary[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n  border-color: var(--accent);\n  color: white;\n}\n.wishlist-button[_ngcontent-%COMP%] {\n  align-items: center;\n  color: inherit;\n  display: inline-flex;\n  font-size: 1.15rem;\n  gap: 0.25rem;\n  margin-right: 0.8rem;\n  text-decoration: none;\n}\n.wishlist-button[_ngcontent-%COMP%]:hover {\n  color: #e11d48;\n}\n.wishlist-count[_ngcontent-%COMP%] {\n  background: #e11d48;\n  border-radius: 999px;\n  color: white;\n  font-size: 0.68rem;\n  font-weight: 700;\n  min-width: 1.15rem;\n  padding: 0.1rem 0.35rem;\n  text-align: center;\n}\n/*# sourceMappingURL=navbar.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Navbar, [{
    type: Component,
    args: [{ selector: "app-navbar", standalone: true, imports: [RouterModule, FormsModule], template: `<nav class="navbar navbar-expand-lg shop-nav">\r
  <div class="container">\r
    <a class="navbar-brand" routerLink="/">\r
      <span class="brand-mark">S</span>\r
      <span>Scott Shop<span class="brand-dot">.</span></span>\r
    </a>\r
    <button\r
      class="navbar-toggler"\r
      type="button"\r
      data-bs-toggle="collapse"\r
      data-bs-target="#navbarContent"\r
      aria-controls="navbarContent"\r
      aria-label="Toggle navigation"\r
    >\r
      <span class="navbar-toggler-icon"></span>\r
    </button>\r
    <div class="collapse navbar-collapse" id="navbarContent">\r
      <ul class="navbar-nav mx-auto mb-2 mb-lg-0">\r
        <li class="nav-item">\r
          <a class="nav-link menu-link" routerLink="/">Home</a>\r
        </li>\r
        <li class="nav-item">\r
          <a class="nav-link menu-link" routerLink="/product-page">Products</a>\r
        </li>\r
        <li class="nav-item">\r
          <a class="nav-link menu-link" routerLink="/contact">Contact</a>\r
        </li>\r
      </ul>\r
      <form\r
        class="nav-actions d-flex align-items-center"\r
        (submit)="$event.preventDefault()"\r
      >\r
        <label class="search-box">\r
          <i class="bi bi-search" aria-hidden="true"></i>\r
          <input\r
            type="search"\r
            [ngModel]="searchTerm"\r
            (ngModelChange)="search($event)"\r
            name="search"\r
            placeholder="Search products..."\r
            aria-label="Search products"\r
          />\r
          @if (searchTerm) {\r
          <button\r
            type="button"\r
            class="clear-search"\r
            (click)="search('')"\r
            aria-label="Clear search"\r
          >\r
            <i class="bi bi-x"></i>\r
          </button>\r
          }\r
        </label>\r
                @if (auth.isLoggedIn()) {\r
        <a routerLink="/wishlist" class="wishlist-button" aria-label="My wishlist">\r
          <i class="bi bi-heart"></i>\r
          @if (wishlistCount() > 0) {\r
            <span class="wishlist-count">{{ wishlistCount() }}</span>\r
          }\r
        </a>\r
        }\r
        <a routerLink="/cart" class="cart-button">\r
          <i class="bi bi-bag me-2"></i>Cart\r
          <span class="cart-count">{{ cartCount() }}</span>\r
        </a>\r
      </form>\r
      <div class="auth-actions">\r
        @if (auth.isLoggedIn()) {\r
        <a\r
          routerLink="/account"\r
          routerLinkActive="active"\r
          class="auth-button account-button"\r
        >\r
          @if (auth.user(); as user) {\r
            @if (user.avatar) {\r
              <img class="account-avatar" [src]="user.avatar" [alt]="user.name" />\r
            } @else {\r
              <i class="bi bi-person-circle account-icon" aria-hidden="true"></i>\r
            }\r
            <span>{{ user.name }}</span>\r
          } @else {\r
            <i class="bi bi-person-circle account-icon" aria-hidden="true"></i>\r
            <span>Account</span>\r
          }\r
        </a>\r
        @if (auth.isStaff()) {\r
          <a routerLink="/admin" class="auth-button">Admin</a>\r
        }\r
        <button type="button" class="auth-button" (click)="logout()">\r
          Logout\r
        </button>\r
        } @else {\r
        <a routerLink="/login" class="auth-button">Login</a>\r
        <a routerLink="/register" class="auth-button auth-button-primary"\r
          >Register</a\r
        >\r
        }\r
      </div>\r
    </div>\r
  </div>\r
</nav>\r
`, styles: ["/* src/app/navbar/navbar.css */\n.shop-nav {\n  position: sticky;\n  top: 0;\n  z-index: 1030;\n  min-height: 78px;\n  background: rgba(255, 255, 255, 0.94);\n  border-bottom: 1px solid var(--line);\n  -webkit-backdrop-filter: blur(12px);\n  backdrop-filter: blur(12px);\n  animation: nav-drop 0.55s ease-out both;\n  transition: box-shadow 0.25s ease, background 0.25s ease;\n}\n.shop-nav:hover {\n  background: rgba(255, 255, 255, 0.98);\n  box-shadow: 0 8px 24px rgb(23 32 51 / 0.06);\n}\n@keyframes nav-drop {\n  from {\n    opacity: 0;\n    transform: translateY(-100%);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.nav-link {\n  color: var(--muted);\n  font-size: 0.9rem;\n  font-weight: 600;\n  letter-spacing: 0.02em;\n}\n.navbar-brand {\n  align-items: center;\n  display: flex;\n  font-family: var(--font-display);\n  font-size: 1.65rem;\n  font-weight: 700;\n  gap: 0.55rem;\n  text-decoration: none;\n  transition: color 0.2s ease, transform 0.2s ease;\n}\n.navbar-brand:hover {\n  color: var(--accent);\n  transform: translateY(-1px);\n}\n.brand-mark {\n  align-items: center;\n  background: var(--accent);\n  border-radius: 12px 12px 12px 3px;\n  color: white;\n  display: inline-flex;\n  font-family: var(--font-body);\n  font-size: 1rem;\n  height: 34px;\n  justify-content: center;\n  width: 34px;\n}\n.brand-dot {\n  color: var(--accent);\n}\n.menu-link {\n  border-radius: 8px;\n  padding: 0.55rem 1rem !important;\n  transition: background 0.2s ease, color 0.2s ease;\n}\n.menu-link:hover {\n  background: #fff0ec;\n  color: var(--accent) !important;\n}\n.nav-actions {\n  flex: 1;\n  gap: 0.7rem;\n  justify-content: flex-end;\n}\n.search-box {\n  align-items: center;\n  background: #f7f5f0;\n  border: 1px solid transparent;\n  border-radius: 999px;\n  color: var(--muted);\n  display: flex;\n  flex: 1;\n  max-width: 290px;\n  min-width: 190px;\n  padding: 0.55rem 0.9rem;\n  transition:\n    background 0.2s ease,\n    border-color 0.2s ease,\n    box-shadow 0.2s ease;\n}\n.search-box:focus-within {\n  background: white;\n  border-color: #f2b5a5;\n  box-shadow: 0 0 0 4px rgb(231 111 81 / 0.1);\n}\n.search-box input {\n  background: transparent;\n  border: 0;\n  color: var(--ink);\n  font-size: 0.78rem;\n  margin-left: 0.55rem;\n  min-width: 0;\n  outline: 0;\n  width: 100%;\n}\n.search-box input::placeholder {\n  color: #9299a5;\n}\n.search-box input::-webkit-search-cancel-button,\n.search-box input::-webkit-search-decoration {\n  -webkit-appearance: none;\n  appearance: none;\n}\n.search-box input::-ms-clear {\n  display: none;\n}\n.clear-search {\n  background: none;\n  border: 0;\n  color: var(--muted);\n  cursor: pointer;\n  padding: 0;\n}\n.cart-button {\n  align-items: center;\n  background: var(--ink);\n  border-radius: 999px;\n  color: white;\n  display: inline-flex;\n  font-size: 0.85rem;\n  font-weight: 600;\n  padding: 0.65rem 0.9rem 0.65rem 1rem;\n  text-decoration: none;\n  transition: background 0.2s ease, box-shadow 0.2s ease;\n}\n.cart-button:hover {\n  background: var(--accent);\n  box-shadow: 0 6px 14px rgb(231 111 81 / 0.25);\n  color: white;\n}\n.cart-count {\n  align-items: center;\n  background: var(--accent);\n  border-radius: 50%;\n  display: inline-flex;\n  font-size: 0.7rem;\n  height: 22px;\n  justify-content: center;\n  margin-left: 0.45rem;\n  width: 22px;\n}\n@media (max-width: 991px) {\n  .nav-actions {\n    align-items: stretch !important;\n    flex-direction: column;\n    margin-bottom: 0.75rem;\n  }\n  .search-box {\n    max-width: none;\n    width: 100%;\n  }\n  .cart-button {\n    justify-content: center;\n  }\n}\n.auth-actions {\n  align-items: center;\n  display: flex;\n  gap: 0.6rem;\n  margin-left: 0.75rem;\n}\n.auth-button {\n  background: transparent;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  color: var(--ink);\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.5rem 0.85rem;\n  text-decoration: none;\n}\n.account-button {\n  align-items: center;\n  display: inline-flex;\n  gap: 0.4rem;\n  max-width: 190px;\n}\n.account-button > span {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.account-avatar {\n  border-radius: 50%;\n  flex: 0 0 1.35rem;\n  height: 1.35rem;\n  object-fit: cover;\n  width: 1.35rem;\n}\n.account-icon {\n  font-size: 1rem;\n}\n.auth-button:hover {\n  border-color: var(--accent);\n  color: var(--accent);\n}\n.auth-button.active {\n  background: #fff0ec;\n  border-color: var(--accent);\n  color: var(--accent);\n}\n.auth-button-primary {\n  background: var(--ink);\n  border-color: var(--ink);\n  color: white;\n}\n.auth-button-primary:hover {\n  background: var(--accent);\n  border-color: var(--accent);\n  color: white;\n}\n.wishlist-button {\n  align-items: center;\n  color: inherit;\n  display: inline-flex;\n  font-size: 1.15rem;\n  gap: 0.25rem;\n  margin-right: 0.8rem;\n  text-decoration: none;\n}\n.wishlist-button:hover {\n  color: #e11d48;\n}\n.wishlist-count {\n  background: #e11d48;\n  border-radius: 999px;\n  color: white;\n  font-size: 0.68rem;\n  font-weight: 700;\n  min-width: 1.15rem;\n  padding: 0.1rem 0.35rem;\n  text-align: center;\n}\n/*# sourceMappingURL=navbar.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Navbar, { className: "Navbar", filePath: "src/app/navbar/navbar.ts", lineNumber: 15 });
})();

// src/app/app.ts
function App_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-navbar");
  }
}
function App_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-footer");
  }
}
var App = class _App {
  title = "ng_web";
  auth = inject(AuthService);
  cartStore = inject(CartStore);
  router = inject(Router);
  // True while the address starts with /admin: the admin area has its own layout
  isAdminArea = toSignal(this.router.events.pipe(filter((event) => event instanceof NavigationEnd), map((event) => event.urlAfterRedirects.startsWith("/admin"))), { initialValue: this.router.url.startsWith("/admin") });
  ngOnInit() {
    localStorage.removeItem("myCart");
    localStorage.removeItem("products");
    if (this.auth.isLoggedIn()) {
      this.auth.loadCurrentUser().subscribe({ error: () => {
      } });
    }
    this.cartStore.refresh().subscribe();
  }
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 3, vars: 2, template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, App_Conditional_0_Template, 1, 0, "app-navbar");
      \u0275\u0275element(1, "router-outlet");
      \u0275\u0275conditionalCreate(2, App_Conditional_2_Template, 1, 0, "app-footer");
    }
    if (rf & 2) {
      \u0275\u0275conditional(!ctx.isAdminArea() ? 0 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(!ctx.isAdminArea() ? 2 : -1);
    }
  }, dependencies: [Footer, RouterOutlet, Navbar], styles: ["\n\napp-root[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-height: 100vh;\n}\nrouter-outlet[_ngcontent-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=app.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [Footer, RouterOutlet, Navbar], template: "@if (!isAdminArea()) {\r\n  <app-navbar></app-navbar>\r\n}\r\n<router-outlet />\r\n@if (!isAdminArea()) {\r\n  <app-footer></app-footer>\r\n}", styles: ["/* src/app/app.css */\napp-root {\n  display: flex;\n  flex-direction: column;\n  min-height: 100vh;\n}\nrouter-outlet {\n  display: block;\n}\n/*# sourceMappingURL=app.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/app/app.ts", lineNumber: 16 });
})();

// src/app/interceptors/auth.interceptor.ts
var authInterceptor = (request, next) => {
  const auth = inject(AuthService);
  if (!request.url.startsWith(environment.apiUrl)) {
    return next(request);
  }
  const token = auth.getToken();
  const authorizedRequest = token ? request.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : request;
  return next(authorizedRequest).pipe(catchError((error) => {
    if (error.status === 401 && token) {
      auth.clearSession();
    }
    return throwError(() => error);
  }));
};

// src/main.ts
bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
}).catch((err) => console.error(err));
/*! Bundled license information:

@angular/core/fesm2022/rxjs-interop.mjs:
  (**
   * @license Angular v20.1.2
   * (c) 2010-2025 Google LLC. https://angular.io/
   * License: MIT
   *)
*/
//# sourceMappingURL=main.js.map
