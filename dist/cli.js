#!/usr/bin/env node
var __create = Object.create;
var { getPrototypeOf: __getProtoOf, defineProperty: __defProp, getOwnPropertyNames: __getOwnPropNames } = Object;
var __hasOwnProp = Object.prototype.hasOwnProperty;
function __accessProp(key) {
  return this[key];
}
var __toESMCache_node, __toESMCache_esm, __toESM = (mod, isNodeMode, target) => {
  var canCache = mod != null && typeof mod === "object";
  if (canCache) {
    var cache = isNodeMode ? __toESMCache_node ??= /* @__PURE__ */ new WeakMap : __toESMCache_esm ??= /* @__PURE__ */ new WeakMap, cached = cache.get(mod);
    if (cached)
      return cached;
  }
  target = mod != null ? __create(__getProtoOf(mod)) : {};
  let to = isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", { value: mod, enumerable: !0 }) : target;
  if (mod && typeof mod === "object" || typeof mod === "function") {
    for (let key of __getOwnPropNames(mod))
      if (!__hasOwnProp.call(to, key))
        __defProp(to, key, {
          get: __accessProp.bind(mod, key),
          enumerable: !0
        });
  }
  if (canCache)
    cache.set(mod, to);
  return to;
};
var __commonJS = (cb, mod) => () => (mod || cb((mod = { exports: {} }).exports, mod), mod.exports);

// node_modules/picocolors/picocolors.js
var require_picocolors = __commonJS(function(exports, module) {
  var p = process || {}, argv = p.argv || [], env = p.env || {}, isColorSupported = !(!!env.NO_COLOR || argv.includes("--no-color")) && (!!env.FORCE_COLOR || argv.includes("--color") || p.platform === "win32" || (p.stdout || {}).isTTY && env.TERM !== "dumb" || !!env.CI), formatter = (open, close, replace = open) => (input) => {
    let string = "" + input, index = string.indexOf(close, open.length);
    return ~index ? open + replaceClose(string, close, replace, index) + close : open + string + close;
  }, replaceClose = (string, close, replace, index) => {
    let result = "", cursor = 0;
    do
      result += string.substring(cursor, index) + replace, cursor = index + close.length, index = string.indexOf(close, cursor);
    while (~index);
    return result + string.substring(cursor);
  }, createColors = (enabled = isColorSupported) => {
    let f = enabled ? formatter : () => String;
    return {
      isColorSupported: enabled,
      reset: f("\x1B[0m", "\x1B[0m"),
      bold: f("\x1B[1m", "\x1B[22m", "\x1B[22m\x1B[1m"),
      dim: f("\x1B[2m", "\x1B[22m", "\x1B[22m\x1B[2m"),
      italic: f("\x1B[3m", "\x1B[23m"),
      underline: f("\x1B[4m", "\x1B[24m"),
      inverse: f("\x1B[7m", "\x1B[27m"),
      hidden: f("\x1B[8m", "\x1B[28m"),
      strikethrough: f("\x1B[9m", "\x1B[29m"),
      black: f("\x1B[30m", "\x1B[39m"),
      red: f("\x1B[31m", "\x1B[39m"),
      green: f("\x1B[32m", "\x1B[39m"),
      yellow: f("\x1B[33m", "\x1B[39m"),
      blue: f("\x1B[34m", "\x1B[39m"),
      magenta: f("\x1B[35m", "\x1B[39m"),
      cyan: f("\x1B[36m", "\x1B[39m"),
      white: f("\x1B[37m", "\x1B[39m"),
      gray: f("\x1B[90m", "\x1B[39m"),
      bgBlack: f("\x1B[40m", "\x1B[49m"),
      bgRed: f("\x1B[41m", "\x1B[49m"),
      bgGreen: f("\x1B[42m", "\x1B[49m"),
      bgYellow: f("\x1B[43m", "\x1B[49m"),
      bgBlue: f("\x1B[44m", "\x1B[49m"),
      bgMagenta: f("\x1B[45m", "\x1B[49m"),
      bgCyan: f("\x1B[46m", "\x1B[49m"),
      bgWhite: f("\x1B[47m", "\x1B[49m"),
      blackBright: f("\x1B[90m", "\x1B[39m"),
      redBright: f("\x1B[91m", "\x1B[39m"),
      greenBright: f("\x1B[92m", "\x1B[39m"),
      yellowBright: f("\x1B[93m", "\x1B[39m"),
      blueBright: f("\x1B[94m", "\x1B[39m"),
      magentaBright: f("\x1B[95m", "\x1B[39m"),
      cyanBright: f("\x1B[96m", "\x1B[39m"),
      whiteBright: f("\x1B[97m", "\x1B[39m"),
      bgBlackBright: f("\x1B[100m", "\x1B[49m"),
      bgRedBright: f("\x1B[101m", "\x1B[49m"),
      bgGreenBright: f("\x1B[102m", "\x1B[49m"),
      bgYellowBright: f("\x1B[103m", "\x1B[49m"),
      bgBlueBright: f("\x1B[104m", "\x1B[49m"),
      bgMagentaBright: f("\x1B[105m", "\x1B[49m"),
      bgCyanBright: f("\x1B[106m", "\x1B[49m"),
      bgWhiteBright: f("\x1B[107m", "\x1B[49m")
    };
  };
  module.exports = createColors();
  module.exports.createColors = createColors;
});

// node_modules/@clack/core/dist/index.mjs
import { styleText } from "node:util";
import { stdout, stdin } from "node:process";
import f__default from "node:readline";

// node_modules/fast-string-truncated-width/dist/utils.js
var getCodePointsLength = (() => {
  let SURROGATE_PAIR_RE = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g;
  return (input) => {
    let surrogatePairsNr = 0;
    SURROGATE_PAIR_RE.lastIndex = 0;
    while (SURROGATE_PAIR_RE.test(input))
      surrogatePairsNr += 1;
    return input.length - surrogatePairsNr;
  };
})(), isFullWidth = (x) => x === 12288 || x >= 65281 && x <= 65376 || x >= 65504 && x <= 65510, isWideNotCJKTNotEmoji = (x) => x === 8987 || x === 9001 || x >= 12272 && x <= 12287 || x >= 12289 && x <= 12350 || x >= 12441 && x <= 12543 || x >= 12549 && x <= 12591 || x >= 12593 && x <= 12686 || x >= 12688 && x <= 12771 || x >= 12783 && x <= 12830 || x >= 12832 && x <= 12871 || x >= 12880 && x <= 19903 || x >= 65040 && x <= 65049 || x >= 65072 && x <= 65106 || x >= 65108 && x <= 65126 || x >= 65128 && x <= 65131 || x >= 127488 && x <= 127490 || x >= 127504 && x <= 127547 || x >= 127552 && x <= 127560 || x >= 131072 && x <= 196605 || x >= 196608 && x <= 262141;

// node_modules/fast-string-truncated-width/dist/index.js
var ANSI_RE = /[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-ORZcf-nqry=><]|\u001b\]8;[^;]*;.*?(?:\u0007|\u001b\u005c)/y, CONTROL_RE = /[\x00-\x08\x0A-\x1F\x7F-\x9F]{1,1000}/y, CJKT_WIDE_RE = /(?:(?![\uFF61-\uFF9F\uFF00-\uFFEF])[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Tangut}]){1,1000}/yu, TAB_RE = /\t{1,1000}/y, EMOJI_RE = /[\u{1F1E6}-\u{1F1FF}]{2}|\u{1F3F4}[\u{E0061}-\u{E007A}]{2}[\u{E0030}-\u{E0039}\u{E0061}-\u{E007A}]{1,3}\u{E007F}|(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|\p{Emoji_Presentation})(?:\u200D(?:\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|\p{Emoji_Presentation}|\p{Emoji}\uFE0F\u20E3?))*/yu, LATIN_RE = /(?:[\x20-\x7E\xA0-\xFF](?!\uFE0F)){1,1000}/y, MODIFIER_RE = /\p{M}+/gu, NO_TRUNCATION = { limit: 1 / 0, ellipsis: "" }, getStringTruncatedWidth = (input, truncationOptions = {}, widthOptions = {}) => {
  let LIMIT = truncationOptions.limit ?? 1 / 0, ELLIPSIS = truncationOptions.ellipsis ?? "", ELLIPSIS_WIDTH = truncationOptions?.ellipsisWidth ?? (ELLIPSIS ? getStringTruncatedWidth(ELLIPSIS, NO_TRUNCATION, widthOptions).width : 0), ANSI_WIDTH = 0, CONTROL_WIDTH = widthOptions.controlWidth ?? 0, TAB_WIDTH = widthOptions.tabWidth ?? 8, EMOJI_WIDTH = widthOptions.emojiWidth ?? 2, FULL_WIDTH_WIDTH = 2, REGULAR_WIDTH = widthOptions.regularWidth ?? 1, WIDE_WIDTH = widthOptions.wideWidth ?? 2, PARSE_BLOCKS = [
    [LATIN_RE, REGULAR_WIDTH],
    [ANSI_RE, 0],
    [CONTROL_RE, CONTROL_WIDTH],
    [TAB_RE, TAB_WIDTH],
    [EMOJI_RE, EMOJI_WIDTH],
    [CJKT_WIDE_RE, WIDE_WIDTH]
  ], indexPrev = 0, index = 0, length = input.length, lengthExtra = 0, truncationEnabled = !1, truncationIndex = length, truncationLimit = Math.max(0, LIMIT - ELLIPSIS_WIDTH), unmatchedStart = 0, unmatchedEnd = 0, width = 0, widthExtra = 0;
  outer:
    while (!0) {
      if (unmatchedEnd > unmatchedStart || index >= length && index > indexPrev) {
        let unmatched = input.slice(unmatchedStart, unmatchedEnd) || input.slice(indexPrev, index);
        lengthExtra = 0;
        for (let char of unmatched.replaceAll(MODIFIER_RE, "")) {
          let codePoint = char.codePointAt(0) || 0;
          if (isFullWidth(codePoint))
            widthExtra = 2;
          else if (isWideNotCJKTNotEmoji(codePoint))
            widthExtra = WIDE_WIDTH;
          else
            widthExtra = REGULAR_WIDTH;
          if (width + widthExtra > truncationLimit)
            truncationIndex = Math.min(truncationIndex, Math.max(unmatchedStart, indexPrev) + lengthExtra);
          if (width + widthExtra > LIMIT) {
            truncationEnabled = !0;
            break outer;
          }
          lengthExtra += char.length, width += widthExtra;
        }
        unmatchedStart = unmatchedEnd = 0;
      }
      if (index >= length)
        break outer;
      for (let i = 0, l = PARSE_BLOCKS.length;i < l; i++) {
        let [BLOCK_RE, BLOCK_WIDTH] = PARSE_BLOCKS[i];
        if (BLOCK_RE.lastIndex = index, BLOCK_RE.test(input)) {
          if (lengthExtra = BLOCK_RE === CJKT_WIDE_RE ? getCodePointsLength(input.slice(index, BLOCK_RE.lastIndex)) : BLOCK_RE === EMOJI_RE ? 1 : BLOCK_RE.lastIndex - index, widthExtra = lengthExtra * BLOCK_WIDTH, width + widthExtra > truncationLimit)
            truncationIndex = Math.min(truncationIndex, index + Math.floor((truncationLimit - width) / BLOCK_WIDTH));
          if (width + widthExtra > LIMIT) {
            truncationEnabled = !0;
            break outer;
          }
          width += widthExtra, unmatchedStart = indexPrev, unmatchedEnd = index, index = indexPrev = BLOCK_RE.lastIndex;
          continue outer;
        }
      }
      index += 1;
    }
  return {
    width: truncationEnabled ? truncationLimit : width,
    index: truncationEnabled ? truncationIndex : length,
    truncated: truncationEnabled,
    ellipsed: truncationEnabled && LIMIT >= ELLIPSIS_WIDTH
  };
}, dist_default = getStringTruncatedWidth;

// node_modules/fast-string-width/dist/index.js
var NO_TRUNCATION2 = {
  limit: 1 / 0,
  ellipsis: "",
  ellipsisWidth: 0
}, fastStringWidth = (input, options = {}) => dist_default(input, NO_TRUNCATION2, options).width, dist_default2 = fastStringWidth;

// node_modules/fast-wrap-ansi/lib/main.js
var ESC = "\x1B", CSI = "", END_CODE = 39, ANSI_ESCAPE_BELL = "\x07", ANSI_CSI = "[", ANSI_OSC = "]", ANSI_SGR_TERMINATOR = "m", ANSI_ESCAPE_LINK = `${ANSI_OSC}8;;`, GROUP_REGEX = new RegExp(`(?:\\${ANSI_CSI}(?<code>\\d+)m|\\${ANSI_ESCAPE_LINK}(?<uri>[^${ANSI_ESCAPE_BELL}]*)${ANSI_ESCAPE_BELL})`, "y"), ESC_REGEX = new RegExp(`[${ESC}${CSI}
]`, "g"), getClosingCode = (openingCode) => {
  if (openingCode >= 30 && openingCode <= 37)
    return 39;
  if (openingCode >= 90 && openingCode <= 97)
    return 39;
  if (openingCode >= 40 && openingCode <= 47)
    return 49;
  if (openingCode >= 100 && openingCode <= 107)
    return 49;
  if (openingCode === 1 || openingCode === 2)
    return 22;
  if (openingCode === 3)
    return 23;
  if (openingCode === 4)
    return 24;
  if (openingCode === 7)
    return 27;
  if (openingCode === 8)
    return 28;
  if (openingCode === 9)
    return 29;
  if (openingCode === 0)
    return 0;
  return;
}, wrapAnsiCode = (code) => `${ESC}${ANSI_CSI}${code}${ANSI_SGR_TERMINATOR}`, wrapAnsiHyperlink = (url) => `${ESC}${ANSI_ESCAPE_LINK}${url}${ANSI_ESCAPE_BELL}`, hasSegmenter = typeof Intl < "u" && typeof Intl.Segmenter === "function", segmenter = hasSegmenter ? new Intl.Segmenter : void 0, NON_ASCII_REGEX = /\P{ASCII}/u, wrapWord = (rows, word, columns) => {
  let characters = (segmenter && NON_ASCII_REGEX.test(word) ? Array.from(segmenter.segment(word), (segment) => segment.segment) : word)[Symbol.iterator](), isInsideEscape = !1, isInsideLinkEscape = !1, lastRow = rows.at(-1), visible = lastRow === void 0 ? 0 : dist_default2(lastRow), currentCharacter = characters.next(), nextCharacter = characters.next(), rawCharacterIndex = 0;
  while (!currentCharacter.done) {
    let character = currentCharacter.value, characterLength = dist_default2(character);
    if (visible + characterLength <= columns)
      rows[rows.length - 1] += character;
    else
      rows.push(character), visible = 0;
    if (character === ESC || character === CSI)
      isInsideEscape = !0, isInsideLinkEscape = word.startsWith(ANSI_ESCAPE_LINK, rawCharacterIndex + 1);
    if (isInsideEscape) {
      if (isInsideLinkEscape) {
        if (character === ANSI_ESCAPE_BELL)
          isInsideEscape = !1, isInsideLinkEscape = !1;
      } else if (character[0] === ANSI_SGR_TERMINATOR)
        isInsideEscape = !1;
    } else if (visible += characterLength, visible === columns && !nextCharacter.done)
      rows.push(""), visible = 0;
    currentCharacter = nextCharacter, nextCharacter = characters.next(), rawCharacterIndex += character.length;
  }
  if (lastRow = rows.at(-1), !visible && lastRow !== void 0 && lastRow.length && rows.length > 1)
    rows[rows.length - 2] += rows.pop();
}, NON_PRINTABLE_ASCII_REGEX = /[^\x20-\x7E]/, stringVisibleTrimSpacesRight = (string) => {
  if (!NON_PRINTABLE_ASCII_REGEX.test(string)) {
    let end = string.length;
    while (end && string.charCodeAt(end - 1) === 32)
      end--;
    return end === string.length ? string : string.slice(0, end);
  }
  let words = string.split(" "), last = words.length;
  while (last) {
    if (dist_default2(words[last - 1]))
      break;
    last--;
  }
  if (last === words.length)
    return string;
  return words.slice(0, last).join(" ") + words.slice(last).join("");
}, exec = (string, columns, options = {}) => {
  if (options.trim !== !1 && string.trim() === "")
    return "";
  let returnValue = "", escapeCode, escapeUrl, words = string.split(" "), rows = [""], rowLength = 0;
  for (let index = 0;index < words.length; index++) {
    let word = words[index];
    if (options.trim !== !1) {
      let row = rows.at(-1) ?? "", trimmed = row.trimStart();
      if (row.length !== trimmed.length)
        rows[rows.length - 1] = trimmed, rowLength = dist_default2(trimmed);
    }
    if (index !== 0) {
      if (rowLength >= columns && (options.wordWrap === !1 || options.trim === !1))
        rows.push(""), rowLength = 0;
      if (rowLength || options.trim === !1)
        rows[rows.length - 1] += " ", rowLength++;
    }
    let wordLength = dist_default2(word);
    if (options.hard && wordLength > columns) {
      let remainingColumns = columns - rowLength, breaksStartingThisLine = 1 + Math.floor((wordLength - remainingColumns - 1) / columns);
      if (Math.floor((wordLength - 1) / columns) < breaksStartingThisLine)
        rows.push("");
      wrapWord(rows, word, columns), rowLength = dist_default2(rows.at(-1) ?? "");
      continue;
    }
    if (rowLength + wordLength > columns && rowLength && wordLength) {
      if (options.wordWrap === !1 && rowLength < columns) {
        wrapWord(rows, word, columns), rowLength = dist_default2(rows.at(-1) ?? "");
        continue;
      }
      rows.push(""), rowLength = 0;
    }
    if (rowLength + wordLength > columns && options.wordWrap === !1) {
      wrapWord(rows, word, columns), rowLength = dist_default2(rows.at(-1) ?? "");
      continue;
    }
    rows[rows.length - 1] += word, rowLength += wordLength;
  }
  if (options.trim !== !1)
    rows = rows.map((row) => stringVisibleTrimSpacesRight(row));
  let preString = rows.join(`
`), length = preString.length, close = () => {
    if (escapeUrl)
      returnValue += wrapAnsiHyperlink("");
    let closingCode = escapeCode ? getClosingCode(escapeCode) : void 0;
    if (escapeCode && closingCode)
      returnValue += wrapAnsiCode(closingCode);
  }, reopen = () => {
    if (escapeCode && getClosingCode(escapeCode))
      returnValue += wrapAnsiCode(escapeCode);
    if (escapeUrl)
      returnValue += wrapAnsiHyperlink(escapeUrl);
  }, i = 0;
  while (i < length) {
    ESC_REGEX.lastIndex = i;
    let special = ESC_REGEX.exec(preString);
    if (special === null) {
      returnValue += preString.slice(i);
      break;
    }
    let index = special.index;
    if (index > i) {
      if (returnValue += preString.slice(i, index), preString[index] === `
`)
        close();
    }
    let character = preString[index];
    if (returnValue += character, character === `
`) {
      if (preString[index + 1] === `
`)
        close();
      else
        reopen();
      i = index + 1;
      continue;
    }
    let end = index;
    GROUP_REGEX.lastIndex = index + 1;
    let groupsResult = GROUP_REGEX.exec(preString);
    if (groupsResult) {
      let groups = groupsResult.groups;
      if (groups?.code !== void 0) {
        let code = Number.parseFloat(groups.code);
        escapeCode = code === END_CODE ? void 0 : code;
      } else if (groups?.uri !== void 0)
        escapeUrl = groups.uri.length === 0 ? void 0 : groups.uri;
      returnValue += groupsResult[0], end += groupsResult[0].length;
    }
    if (preString[end + 1] === `
`)
      close();
    i = end + 1;
  }
  return returnValue;
}, CRLF_OR_LF = /\r?\n/;
function wrapAnsi(string, columns, options) {
  return String(string).normalize().split(CRLF_OR_LF).map((line) => exec(line, columns, options)).join(`
`);
}

// node_modules/sisteransi/dist/index.js
var cursor = {
  to(x, y) {
    if (y === void 0)
      return `\x1B[${x + 1}G`;
    return `\x1B[${y + 1};${x + 1}H`;
  },
  move(x, y) {
    let ret = "";
    if (x < 0)
      ret += `\x1B[${-x}D`;
    else if (x > 0)
      ret += `\x1B[${x}C`;
    if (y < 0)
      ret += `\x1B[${-y}A`;
    else if (y > 0)
      ret += `\x1B[${y}B`;
    return ret;
  },
  up: (count = 1) => count === 0 ? "" : `\x1B[${count}A`,
  down: (count = 1) => count === 0 ? "" : `\x1B[${count}B`,
  forward: (count = 1) => count === 0 ? "" : `\x1B[${count}C`,
  backward: (count = 1) => count === 0 ? "" : `\x1B[${count}D`,
  nextLine: (count = 1) => "\x1B[E".repeat(count),
  prevLine: (count = 1) => "\x1B[F".repeat(count),
  left: "\x1B[G",
  hide: "\x1B[?25l",
  show: "\x1B[?25h",
  save: "\x1B7",
  restore: "\x1B8"
};
var erase = {
  screen: "\x1B[2J",
  up: (count = 1) => "\x1B[1J".repeat(count),
  down: (count = 1) => "\x1B[J".repeat(count),
  line: "\x1B[2K",
  lineEnd: "\x1B[K",
  lineStart: "\x1B[1K",
  lines(count) {
    let clear = "";
    for (let i = 0;i < count; i++)
      clear += this.line + (i < count - 1 ? cursor.up() : "");
    if (count)
      clear += cursor.left;
    return clear;
  }
};

// node_modules/@clack/core/dist/index.mjs
function findCursor(o, s, l) {
  if (!l.some((r) => !r.disabled))
    return o;
  let t = o + s, n = Math.max(l.length - 1, 0), e = t < 0 ? n : t > n ? 0 : t;
  return l[e]?.disabled ? findCursor(e, s < 0 ? -1 : 1, l) : e;
}
var a$1 = ["up", "down", "left", "right", "space", "enter", "cancel"], t = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
], settings = {
  actions: new Set(a$1),
  aliases: /* @__PURE__ */ new Map([
    ["k", "up"],
    ["j", "down"],
    ["h", "left"],
    ["l", "right"],
    ["\x03", "cancel"],
    ["escape", "cancel"]
  ]),
  messages: {
    cancel: "Canceled",
    error: "Something went wrong"
  },
  withGuide: !0,
  accessible: void 0,
  date: {
    monthNames: [...t],
    messages: {
      required: "Please enter a valid date",
      invalidMonth: "There are only 12 months in a year",
      invalidDay: (n, e) => `There are only ${n} days in ${e}`,
      afterMin: (n) => `Date must be on or after ${n.toISOString().slice(0, 10)}`,
      beforeMax: (n) => `Date must be on or before ${n.toISOString().slice(0, 10)}`
    }
  }
};
function isAccessible(n) {
  if (n !== void 0)
    return n;
  if (settings.accessible !== void 0)
    return settings.accessible;
  let e = process.env.ACCESSIBLE;
  return e !== void 0 && e !== "" && e !== "0" && e !== "false";
}
function isActionKey(n, e) {
  if (typeof n == "string")
    return settings.aliases.get(n) === e;
  for (let s of n)
    if (s !== void 0 && isActionKey(s, e))
      return !0;
  return !1;
}
function diffLines(i, s) {
  if (i === s)
    return;
  let e = i.split(`
`), t = s.split(`
`), r = Math.max(e.length, t.length), f = [];
  for (let n = 0;n < r; n++)
    e[n] !== t[n] && f.push(n);
  return {
    lines: f,
    numLinesBefore: e.length,
    numLinesAfter: t.length,
    numLines: r
  };
}
var R = globalThis.process.platform.startsWith("win"), CANCEL_SYMBOL = Symbol("clack:cancel");
function isCancel(e) {
  return e === CANCEL_SYMBOL;
}
function setRawMode(e, r) {
  let o = e;
  o.isTTY && o.setRawMode(r);
}
var getColumns = (e) => ("columns" in e) && typeof e.columns == "number" ? e.columns : 80, getRows = (e) => ("rows" in e) && typeof e.rows == "number" ? e.rows : 20;
function wrapTextWithPrefix(e, r, o, n = o, s = o, t) {
  let l = getColumns(e ?? stdout), i = dist_default2(o);
  return wrapAnsi(r, l - i, {
    hard: !0,
    trim: !1
  }).split(`
`).map((c, a, g) => {
    let m = t ? t(c, a) : c;
    return a === 0 ? `${n}${m}` : a === g.length - 1 ? `${s}${m}` : `${o}${m}`;
  }).join(`
`);
}
function runValidation(e, a) {
  if ("~standard" in e) {
    let n = e["~standard"].validate(a);
    return n instanceof Promise ? n.then((r) => r.issues?.at(0)?.message) : n.issues?.at(0)?.message;
  }
  return e(a);
}
var C$1 = class {
  input;
  output;
  _abortSignal;
  rl;
  opts;
  _render;
  _track = !1;
  _prevFrame = "";
  _subscribers = /* @__PURE__ */ new Map;
  _cursor = 0;
  state = "initial";
  error = "";
  value;
  userInput = "";
  get accessible() {
    return isAccessible(this.opts.accessible);
  }
  constructor(t, e = !0) {
    let { input: i = stdin, output: s = stdout, render: r, signal: n, ...o } = t;
    this.opts = o, this.onKeypress = this.onKeypress.bind(this), this.close = this.close.bind(this), this.render = this.render.bind(this), this._render = r.bind(this), this._track = e, this._abortSignal = n, this.input = i, this.output = s;
  }
  unsubscribe() {
    this._subscribers.clear();
  }
  setSubscriber(t, e) {
    let i = this._subscribers.get(t) ?? [];
    i.push(e), this._subscribers.set(t, i);
  }
  on(t, e) {
    this.setSubscriber(t, { cb: e });
  }
  once(t, e) {
    this.setSubscriber(t, { cb: e, once: !0 });
  }
  emit(t, ...e) {
    let i = this._subscribers.get(t) ?? [], s = [];
    for (let r of i)
      r.cb(...e), r.once && s.push(() => i.splice(i.indexOf(r), 1));
    for (let r of s)
      r();
  }
  prompt() {
    return new Promise((t) => {
      if (this._abortSignal) {
        if (this._abortSignal.aborted)
          return this.state = "cancel", this.close(), t(CANCEL_SYMBOL);
        this._abortSignal.addEventListener("abort", () => {
          this.state = "cancel", this.close();
        }, { once: !0 });
      }
      this.rl = f__default.createInterface({
        input: this.input,
        tabSize: 2,
        prompt: "",
        escapeCodeTimeout: 50,
        terminal: !0
      }), this.rl.prompt(), this.opts.initialUserInput !== void 0 && this._setUserInput(this.opts.initialUserInput, !0), this.input.on("keypress", this.onKeypress), setRawMode(this.input, !0), this.output.on("resize", this.render), this.render(), this.once("submit", () => {
        this.output.write(cursor.show), this.output.off("resize", this.render), setRawMode(this.input, !1), t(this.value);
      }), this.once("cancel", () => {
        this.output.write(cursor.show), this.output.off("resize", this.render), setRawMode(this.input, !1), t(CANCEL_SYMBOL);
      });
    });
  }
  _isActionKey(t, e) {
    return t === "\t";
  }
  _shouldSubmit(t, e) {
    return !0;
  }
  _setValue(t) {
    this.value = t, this.emit("value", this.value);
  }
  _setUserInput(t, e) {
    this.userInput = t ?? "", this.emit("userInput", this.userInput), e && this._track && this.rl && (this.rl.write(this.userInput), this._cursor = this.rl.cursor);
  }
  _clearUserInput() {
    this.rl?.write(null, { ctrl: !0, name: "u" }), this._setUserInput("");
  }
  async onKeypress(t, e) {
    if (this.state !== "validating") {
      if (this._track && e.name !== "return" && (e.name && this._isActionKey(t, e) && this.rl?.write(null, { ctrl: !0, name: "h" }), this._cursor = this.rl?.cursor ?? 0, this._setUserInput(this.rl?.line)), this.state === "error" && (this.state = "active"), e?.name && (!this._track && settings.aliases.has(e.name) && this.emit("cursor", settings.aliases.get(e.name)), settings.actions.has(e.name) && this.emit("cursor", e.name)), t && (t.toLowerCase() === "y" || t.toLowerCase() === "n") && this.emit("confirm", t.toLowerCase() === "y"), this.emit("key", t, e), e?.name === "return" && this._shouldSubmit(t, e)) {
        if (this.opts.validate) {
          let i = runValidation(this.opts.validate, this.value), s;
          i instanceof Promise ? (this.state = "validating", this.render(), s = await i) : s = i, s && (this.error = s instanceof Error ? s.message : s, this.state = "error", this.rl?.write(this.userInput));
        }
        this.state !== "error" && (this.state = "submit");
      }
      isActionKey([t, e?.name, e?.sequence], "cancel") && (this.state = "cancel"), (this.state === "submit" || this.state === "cancel") && this.emit("finalize"), this.render(), (this.state === "submit" || this.state === "cancel") && this.close();
    }
  }
  close() {
    this.input.unpipe(), this.input.removeListener("keypress", this.onKeypress), this.output.write(`
`), setRawMode(this.input, !1), this.rl?.close(), this.rl = void 0, this.emit(`${this.state}`, this.value), this.unsubscribe();
  }
  restoreCursor() {
    let t = wrapAnsi(this._prevFrame, getColumns(this.output), { hard: !0, trim: !1 }).split(`
`).length - 1;
    this.output.write(cursor.move(-999, t * -1));
  }
  render() {
    let t = wrapAnsi(this._render(this) ?? "", getColumns(this.output), {
      hard: !0,
      trim: !1
    });
    if (t !== this._prevFrame) {
      if (this.state === "initial")
        this.output.write(cursor.hide);
      else {
        let e = diffLines(this._prevFrame, t), i = getRows(this.output);
        if (this.restoreCursor(), e) {
          let s = Math.max(0, e.numLinesAfter - i), r = Math.max(0, e.numLinesBefore - i), n = e.lines.find((o) => o >= s);
          if (n === void 0) {
            this._prevFrame = t;
            return;
          }
          if (e.lines.length === 1) {
            this.output.write(cursor.move(0, n - r)), this.output.write(erase.lines(1));
            let o = t.split(`
`);
            this.output.write(o[n]), this._prevFrame = t, this.output.write(cursor.move(0, o.length - n - 1));
            return;
          } else if (e.lines.length > 1) {
            if (s < r)
              n = s;
            else {
              let h = n - r;
              h > 0 && this.output.write(cursor.move(0, h));
            }
            this.output.write(erase.down());
            let m = t.split(`
`).slice(n);
            this.output.write(m.join(`
`)), this._prevFrame = t;
            return;
          }
        }
        this.output.write(erase.down());
      }
      this.output.write(t), this.state === "initial" && (this.state = "active"), this._prevFrame = t;
    }
  }
};
class r extends C$1 {
  get cursor() {
    return this.value ? 0 : 1;
  }
  get _value() {
    return this.cursor === 0;
  }
  constructor(t) {
    super(t, !1), this.value = !!t.initialValue, this.on("userInput", () => {
      this.value = this._value;
    }), this.on("confirm", (i) => {
      this.output.write(cursor.move(0, -1)), this.value = i, this.state = "submit", this.close();
    }), this.on("cursor", () => {
      this.value = !this.value;
    });
  }
}
var n$1 = class extends C$1 {
  options;
  cursor = 0;
  get _selectedValue() {
    return this.options[this.cursor];
  }
  changeValue() {
    let e = this._selectedValue;
    this.value = e === void 0 ? void 0 : e.value;
  }
  constructor(e) {
    super(e, !1), this.options = e.options;
    let o = this.options.findIndex(({ value: s }) => s === e.initialValue), t = o === -1 ? 0 : o;
    this.cursor = this.options[t]?.disabled ? findCursor(t, 1, this.options) : t, this.changeValue(), this.on("cursor", (s) => {
      switch (s) {
        case "left":
        case "up":
          this.cursor = findCursor(this.cursor, -1, this.options);
          break;
        case "down":
        case "right":
          this.cursor = findCursor(this.cursor, 1, this.options);
          break;
      }
      this.changeValue();
    });
  }
};
class n extends C$1 {
  get userInputWithCursor() {
    if (this.state === "submit")
      return this.userInput;
    let t = this.userInput;
    if (this.cursor >= t.length)
      return `${this.userInput}█`;
    let r = t.slice(0, this.cursor), s = t.slice(this.cursor, this.cursor + 1), e = t.slice(this.cursor + 1);
    return `${r}${styleText("inverse", s)}${e}`;
  }
  get cursor() {
    return this._cursor;
  }
  constructor(t) {
    super({
      ...t,
      initialUserInput: t.initialUserInput ?? t.initialValue
    }), this.on("userInput", (r) => {
      this._setValue(r);
    }), this.on("finalize", () => {
      this.value || (this.value = t.defaultValue), this.value === void 0 && (this.value = "");
    });
  }
}

// node_modules/@clack/prompts/dist/index.mjs
import { styleText as styleText2, stripVTControlCharacters } from "node:util";
import process$1 from "node:process";
function isUnicodeSupported() {
  if (process$1.platform !== "win32")
    return process$1.env.TERM !== "linux";
  return Boolean(process$1.env.CI) || Boolean(process$1.env.WT_SESSION) || Boolean(process$1.env.TERMINUS_SUBLIME) || process$1.env.ConEmuTask === "{cmd::Cmder}" || process$1.env.TERM_PROGRAM === "Terminus-Sublime" || process$1.env.TERM_PROGRAM === "vscode" || process$1.env.TERM === "xterm-256color" || process$1.env.TERM === "alacritty" || process$1.env.TERMINAL_EMULATOR === "JetBrains-JediTerm";
}
var unicode = isUnicodeSupported();
var unicodeOr = (e, o) => unicode ? e : o, S_STEP_ACTIVE = unicodeOr("◆", "*"), S_STEP_CANCEL = unicodeOr("■", "x"), S_STEP_ERROR = unicodeOr("▲", "x"), S_STEP_SUBMIT = unicodeOr("◇", "o"), S_BAR_START = unicodeOr("┌", "T"), S_BAR = unicodeOr("│", "|"), S_BAR_END = unicodeOr("└", "—"), S_BAR_START_RIGHT = unicodeOr("┐", "T"), S_BAR_END_RIGHT = unicodeOr("┘", "—"), S_RADIO_ACTIVE = unicodeOr("●", ">"), S_RADIO_INACTIVE = unicodeOr("○", " "), S_CHECKBOX_ACTIVE = unicodeOr("◻", "[•]"), S_CHECKBOX_SELECTED = unicodeOr("◼", "[+]"), S_CHECKBOX_INACTIVE = unicodeOr("◻", "[ ]"), S_PASSWORD_MASK = unicodeOr("▪", "•"), S_BAR_H = unicodeOr("─", "-"), S_CORNER_TOP_RIGHT = unicodeOr("╮", "+"), S_CONNECT_LEFT = unicodeOr("├", "+"), S_CORNER_BOTTOM_RIGHT = unicodeOr("╯", "+"), S_CORNER_BOTTOM_LEFT = unicodeOr("╰", "+"), S_CORNER_TOP_LEFT = unicodeOr("╭", "+"), S_INFO = unicodeOr("●", "•"), S_SUCCESS = unicodeOr("◆", "*"), S_WARN = unicodeOr("▲", "!"), S_ERROR = unicodeOr("■", "x"), symbol = (e) => {
  switch (e) {
    case "initial":
    case "active":
      return styleText2("cyan", S_STEP_ACTIVE);
    case "cancel":
      return styleText2("red", S_STEP_CANCEL);
    case "error":
      return styleText2("yellow", S_STEP_ERROR);
    case "submit":
      return styleText2("green", S_STEP_SUBMIT);
    case "validating":
      return styleText2("dim", S_STEP_ACTIVE);
  }
}, symbolBar = (e) => {
  switch (e) {
    case "initial":
    case "active":
      return styleText2("cyan", S_BAR);
    case "cancel":
      return styleText2("red", S_BAR);
    case "error":
      return styleText2("yellow", S_BAR);
    case "submit":
      return styleText2("green", S_BAR);
  }
};
function formatInstructionFooter(e, o, r) {
  let s = r ? `${styleText2("cyan", S_BAR)}  ` : "", n = wrapTextWithPrefix(e, o.join(" • "), s).split(`
`);
  return r && n.push(styleText2("cyan", S_BAR_END)), n;
}
var E$1 = (l, e, w, p, b, C = !1) => {
  let r = e, O = 0;
  if (C)
    for (let i = p - 1;i >= w; i--) {
      let m = l[i];
      if (m && (r -= m.length), O++, r <= b)
        break;
    }
  else
    for (let i = w;i < p; i++) {
      let m = l[i];
      if (m && (r -= m.length), O++, r <= b)
        break;
    }
  return { lineCount: r, removals: O };
}, limitOptions = ({
  cursor: l,
  options: e,
  style: w,
  output: p = process.stdout,
  maxItems: b = Number.POSITIVE_INFINITY,
  columnPadding: C = 0,
  rowPadding: r = 4
}) => {
  let i = getColumns(p) - C, m = getRows(p), M = styleText2("dim", "..."), v = Math.max(m - r, 0), a = Math.max(Math.min(b, v), 5), f = 0;
  l >= a - 3 && (f = Math.max(Math.min(l - a + 3, e.length - a), 0));
  let d = a < e.length && f > 0, c = a < e.length && f + a < e.length, I = Math.min(f + a, e.length), s = [], g = 0;
  d && g++, c && g++;
  let T = f + (d ? 1 : 0), W = I - (c ? 1 : 0);
  for (let t = T;t < W; t++) {
    let n = e[t], o = n !== void 0 ? w(n, t === l) : "", h = wrapAnsi(o, i, {
      hard: !0,
      trim: !1
    }).split(`
`);
    s.push(h), g += h.length;
  }
  if (g > v) {
    let t = 0, n = 0, o = g, h = l - T, u = v, L = () => E$1(s, o, 0, h, u), y = () => E$1(s, o, h + 1, s.length, u, !0);
    d ? ({ lineCount: o, removals: t } = L(), o > u && (c || (u -= 1), { lineCount: o, removals: n } = y())) : (c || (u -= 1), { lineCount: o, removals: n } = y(), o > u && (u -= 1, { lineCount: o, removals: t } = L())), t > 0 && (d = !0, s.splice(0, t)), n > 0 && (c = !0, s.splice(s.length - n, n));
  }
  let x = [];
  d && x.push(M);
  for (let t of s)
    for (let n of t)
      x.push(n);
  return c && x.push(M), x;
};
var confirm = (e) => {
  let a = e.active ?? "Yes", o = e.inactive ?? "No";
  return new r({
    active: a,
    inactive: o,
    signal: e.signal,
    input: e.input,
    output: e.output,
    initialValue: e.initialValue ?? !0,
    render() {
      let i = e.withGuide ?? settings.withGuide, u = `${symbol(this.state)}  `, l = i ? `${styleText2("gray", S_BAR)}  ` : "", f = wrapTextWithPrefix(e.output, e.message, l, u), s = `${i ? `${styleText2("gray", S_BAR)}
` : ""}${f}
`, c = this.value ? a : o;
      switch (this.state) {
        case "submit": {
          let r = i ? `${styleText2("gray", S_BAR)}  ` : "";
          return `${s}${r}${styleText2("dim", c)}`;
        }
        case "cancel": {
          let r = i ? `${styleText2("gray", S_BAR)}  ` : "";
          return `${s}${r}${styleText2(["strikethrough", "dim"], c)}${i ? `
${styleText2("gray", S_BAR)}` : ""}`;
        }
        default: {
          let r = i ? `${styleText2("cyan", S_BAR)}  ` : "", g = i ? styleText2("cyan", S_BAR_END) : "";
          return `${s}${r}${this.value ? `${styleText2("green", S_RADIO_ACTIVE)} ${a}` : `${styleText2("dim", S_RADIO_INACTIVE)} ${styleText2("dim", a)}`}${e.vertical ? i ? `
${styleText2("cyan", S_BAR)}  ` : `
` : ` ${styleText2("dim", "/")} `}${this.value ? `${styleText2("dim", S_RADIO_INACTIVE)} ${styleText2("dim", o)}` : `${styleText2("green", S_RADIO_ACTIVE)} ${o}`}
${g}
`;
        }
      }
    }
  }).prompt();
};
var MULTISELECT_INSTRUCTIONS = [
  `${styleText2("dim", "↑/↓")} to navigate`,
  `${styleText2("dim", "Space:")} select`,
  `${styleText2("dim", "Enter:")} confirm`
];
var log = {
  message: (s = [], {
    symbol: e = styleText2("gray", S_BAR),
    secondarySymbol: r = styleText2("gray", S_BAR),
    output: m = process.stdout,
    spacing: l = 1,
    withGuide: c
  } = {}) => {
    let t = [], o = c ?? settings.withGuide, f = o ? r : "", O = o ? `${e}  ` : "", u = o ? `${r}  ` : "";
    for (let i = 0;i < l; i++)
      t.push(f);
    let g = Array.isArray(s) ? s : s.split(`
`);
    if (g.length > 0) {
      let [i, ...y] = g;
      i.length > 0 ? t.push(`${O}${i}`) : t.push(o ? e : "");
      for (let p of y)
        p.length > 0 ? t.push(`${u}${p}`) : t.push(o ? r : "");
    }
    m.write(`${t.join(`
`)}
`);
  },
  info: (s, e) => {
    log.message(s, { ...e, symbol: styleText2("blue", S_INFO) });
  },
  success: (s, e) => {
    log.message(s, { ...e, symbol: styleText2("green", S_SUCCESS) });
  },
  step: (s, e) => {
    log.message(s, { ...e, symbol: styleText2("green", S_STEP_SUBMIT) });
  },
  warn: (s, e) => {
    log.message(s, { ...e, symbol: styleText2("yellow", S_WARN) });
  },
  warning: (s, e) => {
    log.warn(s, e);
  },
  error: (s, e) => {
    log.message(s, { ...e, symbol: styleText2("red", S_ERROR) });
  }
}, cancel = (o = "", t) => {
  let i = t?.output ?? process.stdout, e = t?.withGuide ?? settings.withGuide ? `${styleText2("gray", S_BAR_END)}  ` : "";
  i.write(`${e}${styleText2("red", o)}

`);
}, intro = (o = "", t) => {
  let i = t?.output ?? process.stdout, e = t?.withGuide ?? settings.withGuide ? `${styleText2("gray", S_BAR_START)}  ` : "";
  i.write(`${e}${o}
`);
}, outro = (o = "", t) => {
  let i = t?.output ?? process.stdout, e = t?.withGuide ?? settings.withGuide ? `${styleText2("gray", S_BAR)}
${styleText2("gray", S_BAR_END)}  ` : "";
  i.write(`${e}${o}

`);
};
var u2 = {
  light: unicodeOr("─", "-"),
  heavy: unicodeOr("━", "="),
  block: unicodeOr("█", "#")
};
var SELECT_INSTRUCTIONS = [
  `${styleText2("dim", "↑/↓")} to navigate`,
  `${styleText2("dim", "Enter:")} confirm`
], c2 = (t, o) => t.includes(`
`) ? t.split(`
`).map((d) => o(d)).join(`
`) : o(t), select = (t) => {
  let o = (n, m) => {
    if (n === void 0)
      return "";
    let s = n.label ?? String(n.value);
    switch (m) {
      case "disabled":
        return `${styleText2("gray", S_RADIO_INACTIVE)} ${c2(s, (i) => styleText2("gray", i))}${n.hint ? ` ${styleText2("dim", `(${n.hint ?? "disabled"})`)}` : ""}`;
      case "selected":
        return `${c2(s, (i) => styleText2("dim", i))}`;
      case "active":
        return `${styleText2("green", S_RADIO_ACTIVE)} ${s}${n.hint ? ` ${styleText2("dim", `(${n.hint})`)}` : ""}`;
      case "cancelled":
        return `${c2(s, (i) => styleText2(["strikethrough", "dim"], i))}`;
      default:
        return `${styleText2("dim", S_RADIO_INACTIVE)} ${c2(s, (i) => styleText2("dim", i))}`;
    }
  }, d = t.showInstructions ?? !0;
  return new n$1({
    options: t.options,
    signal: t.signal,
    input: t.input,
    output: t.output,
    initialValue: t.initialValue,
    render() {
      let n = t.withGuide ?? settings.withGuide, m = `${symbol(this.state)}  `, s = `${symbolBar(this.state)}  `, i = wrapTextWithPrefix(t.output, t.message, s, m), u = `${n ? `${styleText2("gray", S_BAR)}
` : ""}${i}
`;
      switch (this.state) {
        case "submit": {
          let r = n ? `${styleText2("gray", S_BAR)}  ` : "", a = wrapTextWithPrefix(t.output, o(this.options[this.cursor], "selected"), r);
          return `${u}${a}`;
        }
        case "cancel": {
          let r = n ? `${styleText2("gray", S_BAR)}  ` : "", a = wrapTextWithPrefix(t.output, o(this.options[this.cursor], "cancelled"), r);
          return `${u}${a}${n ? `
${styleText2("gray", S_BAR)}` : ""}`;
        }
        default: {
          let r = n ? `${styleText2("cyan", S_BAR)}  ` : "", a = u.split(`
`).length, p = d ? formatInstructionFooter(t.output, SELECT_INSTRUCTIONS, n) : n ? [styleText2("cyan", S_BAR_END)] : [], f = p.join(`
`), b = p.length + 1;
          return `${u}${r}${limitOptions({
            output: t.output,
            cursor: this.cursor,
            options: this.options,
            maxItems: t.maxItems,
            columnPadding: r.length,
            rowPadding: a + b,
            style: (g, x) => o(g, g.disabled ? "disabled" : x ? "active" : "inactive")
          }).join(`
${r}`)}
${f}
`;
        }
      }
    }
  }).prompt();
};
var i = `${styleText2("gray", S_BAR)}  `;
var text = (t) => new n({
  validate: t.validate,
  placeholder: t.placeholder,
  defaultValue: t.defaultValue,
  initialValue: t.initialValue,
  output: t.output,
  signal: t.signal,
  input: t.input,
  render() {
    let r = t?.withGuide ?? settings.withGuide, l = `${`${r ? `${styleText2("gray", S_BAR)}
` : ""}${symbol(this.state)}  `}${t.message}
`, d = t.placeholder && t.placeholder.length > 0 ? styleText2("inverse", t.placeholder[0]) + styleText2("dim", t.placeholder.slice(1)) : styleText2(["inverse", "hidden"], "_"), o = this.userInput ? this.userInputWithCursor : d, s = this.value ?? "";
    switch (this.state) {
      case "validating": {
        let n = r ? `${styleText2("cyan", S_BAR)}  ` : "", i = r ? styleText2("cyan", S_BAR_END) : "", c = styleText2("dim", o), $ = styleText2("dim", "Validating...");
        return `${l}${n}${c}
${i}  ${$}
`;
      }
      case "error": {
        let n = this.error ? `  ${styleText2("yellow", this.error)}` : "", i = r ? `${styleText2("yellow", S_BAR)}  ` : "", c = r ? styleText2("yellow", S_BAR_END) : "";
        return `${l.trim()}
${i}${o}
${c}${n}
`;
      }
      case "submit": {
        let n = s ? `${r ? "  " : ""}${styleText2("dim", s)}` : "", i = r ? styleText2("gray", S_BAR) : "";
        return `${l}${i}${n}`;
      }
      case "cancel": {
        let n = s ? `  ${styleText2(["strikethrough", "dim"], s)}` : "", i = r ? styleText2("gray", S_BAR) : "";
        return `${l}${i}${n}${s.trim() ? `
${i}` : ""}`;
      }
      default: {
        let n = r ? `${styleText2("cyan", S_BAR)}  ` : "", i = r ? styleText2("cyan", S_BAR_END) : "";
        return `${l}${n}${o}
${i}
`;
      }
    }
  }
}).prompt();

// src/cli.ts
import { spawnSync as spawnSync2 } from "node:child_process";
import { existsSync as existsSync2, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join as join2 } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

// src/catalog.ts
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
function loadCatalog(repo) {
  let catalog = JSON.parse(readFileSync(join(repo, "catalog.json"), "utf8"));
  for (let app of catalog.apps) {
    if (!catalog.categories.includes(app.category))
      throw Error(`catalog.json: ${app.id} has unknown category "${app.category}"`);
    if (!app.cask && !app.mas)
      throw Error(`catalog.json: ${app.id} needs a cask or a mas id`);
  }
  return catalog;
}
var appsFor = (catalog, minimal) => catalog.categories.flatMap((category) => catalog.apps.filter((app) => app.category === category && (!minimal || app.minimal)));
function run(cmd) {
  let result = spawnSync(cmd[0], cmd.slice(1), { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  return result.status === 0 ? result.stdout : "";
}
var tool = (name) => {
  let brewed = `/opt/homebrew/bin/${name}`;
  return existsSync(brewed) ? brewed : name;
}, brewfileFor = (apps) => apps.map((app) => app.cask ? `cask ${JSON.stringify(app.cask)}` : `mas ${JSON.stringify(app.name)}, id: ${app.mas}`).join(`
`) + `
`;
function detectInstalled(apps) {
  let casks = new Set(run([tool("brew"), "list", "--cask", "-1"]).split(`
`).filter(Boolean)), masIds = new Set(run([tool("mas"), "list"]).split(`
`).map((line) => Number(line.trim().split(/\s+/)[0])).filter(Boolean)), bundleDirs = ["/Applications", join(homedir(), "Applications")], installed = /* @__PURE__ */ new Set;
  for (let app of apps)
    if (app.app && bundleDirs.some((dir) => existsSync(join(dir, `${app.app}.app`))) || app.cask && casks.has(app.cask) || app.mas && masIds.has(app.mas))
      installed.add(app.id);
  return installed;
}

// src/color.ts
var import_picocolors = __toESM(require_picocolors(), 1), env = process.env, isTTY = process.stdout.isTTY === !0, colorEnabled = !env.NO_COLOR && (!!env.FORCE_COLOR || isTTY && env.TERM !== "dumb"), pc = import_picocolors.createColors(colorEnabled);
var ESC2 = {
  hideCursor: isTTY ? "\x1B[?25l" : "",
  showCursor: isTTY ? "\x1B[?25h" : "",
  up: (n) => isTTY && n > 0 ? `\x1B[${n}A` : "",
  clearDown: isTTY ? "\r\x1B[J" : ""
};

// src/picker.ts
import * as readline from "node:readline";
import { Writable } from "node:stream";
var cancelled = Symbol("cancelled"), S = {
  active: pc.cyan("◆"),
  submit: pc.green("◇"),
  cancel: pc.red("■"),
  bar: pc.gray("│"),
  end: pc.gray("└"),
  on: pc.green("◼"),
  off: pc.dim("◻"),
  partial: pc.yellow("◪"),
  pointer: pc.cyan("❯")
};
function buildRows(items) {
  let rows = [], group;
  for (let item of items) {
    if (group?.group !== item.group)
      group = { kind: "group", group: item.group, items: [] }, rows.push(group);
    group.items.push(item), rows.push({ kind: "item", item });
  }
  return rows;
}
function toggleRow(selected, row) {
  if (row.kind === "item") {
    if (selected.has(row.item.value))
      selected.delete(row.item.value);
    else
      selected.add(row.item.value);
    return;
  }
  let allOn = row.items.every((item) => selected.has(item.value));
  for (let item of row.items)
    if (allOn)
      selected.delete(item.value);
    else
      selected.add(item.value);
}
function toggleAll(selected, items) {
  let allOn = items.every((item) => selected.has(item.value));
  for (let item of items)
    if (allOn)
      selected.delete(item.value);
    else
      selected.add(item.value);
}
var truncate = (text, width) => width <= 1 ? "" : text.length > width ? `${text.slice(0, width - 1)}…` : text;
function pickApps(options) {
  let input = options.input ?? process.stdin, output = options.output ?? process.stdout, { items, message } = options, rows = buildRows(items), selected = new Set(options.initialSelected), labelWidth = Math.max(...items.map((item) => item.label.length)) + 2, hintWidth = Math.max(...items.map((item) => item.hint.length)) + 2, tagWidth = Math.max(0, ...items.map((item) => item.tag?.length ?? 0)), cursor = 1, scroll = 0, lastHeight = 0, columns = () => output.columns && output.columns > 0 ? output.columns : 80, visibleRows = () => Math.max(6, Math.min(rows.length, (output.rows || 30) - 12)), renderRow = (row, isCursor) => {
    let pointer = isCursor ? S.pointer : " ";
    if (row.kind === "group") {
      let on = row.items.filter((item) => selected.has(item.value)).length, box = on === row.items.length ? S.on : on === 0 ? S.off : S.partial, title = isCursor ? pc.underline(pc.bold(row.group)) : pc.bold(row.group);
      return `${S.bar} ${pointer} ${box} ${title} ${pc.dim(`${on}/${row.items.length}`)}`;
    }
    let { item } = row, isOn = selected.has(item.value), box = isOn ? S.on : S.off, name = item.label.padEnd(labelWidth), styledName = isCursor ? pc.bold(name) : isOn ? name : pc.dim(name), room = Math.min(hintWidth, columns() - 8 - labelWidth - tagWidth - 1), hint = pc.dim(truncate(item.hint, room).padEnd(room)), tag = item.tag === "App Store" ? pc.cyan(item.tag) : item.tag ?? "";
    return `${S.bar} ${pointer}   ${box} ${styledName}${hint}${pc.dim(tag)}`;
  }, render = (state) => {
    let lines = [], icon = state === "active" ? S.active : state === "submit" ? S.submit : S.cancel;
    if (lines.push(S.bar, `${icon}  ${pc.bold(message)}`), state === "active") {
      let height = visibleRows();
      if (cursor < scroll)
        scroll = cursor;
      if (cursor >= scroll + height)
        scroll = cursor - height + 1;
      lines.push(`${S.bar}  ${pc.dim("↑↓ move · space toggle · → next group · a all · enter confirm")}`), lines.push(scroll > 0 ? `${S.bar}   ${pc.dim(`↑ ${scroll} more`)}` : S.bar), rows.slice(scroll, scroll + height).forEach((row, i) => lines.push(renderRow(row, scroll + i === cursor)));
      let below = rows.length - scroll - height;
      lines.push(below > 0 ? `${S.bar}   ${pc.dim(`↓ ${below} more`)}` : S.bar);
      let skipped = items.filter((item) => !selected.has(item.value)), count = `${pc.green(String(items.length - skipped.length))} of ${items.length} apps selected`, skipNote = skipped.length ? pc.dim(` · skipping ${truncate(skipped.map((s) => s.label).join(", "), columns() - 40)}`) : "";
      if (lines.push(`${S.bar}  ${count}${skipNote}`), options.footnote)
        lines.push(`${S.end}  ${pc.dim(options.footnote)}`);
      else
        lines.push(S.end);
    } else if (state === "submit") {
      let skipped = items.length - selected.size;
      lines.push(`${S.bar}  ${pc.dim(`${selected.size} selected${skipped ? `, ${skipped} skipped` : ""}`)}`);
    } else
      lines.push(`${S.bar}  ${pc.dim(pc.strikethrough("cancelled"))}`);
    output.write(`${ESC2.up(lastHeight)}${ESC2.clearDown}${lines.join(`
`)}
`), lastHeight = lines.length;
  };
  return new Promise((resolve) => {
    let rl = readline.createInterface({
      input,
      output: new Writable({ write: (_c, _e, done) => done() }),
      terminal: !1
    });
    if (input.isTTY)
      input.setRawMode(!0);
    readline.emitKeypressEvents(input, rl), output.write(ESC2.hideCursor);
    let finish = (result) => {
      if (input.removeListener("keypress", onKey), input.isTTY)
        input.setRawMode(!1);
      rl.close(), input.pause(), render(result === cancelled ? "cancel" : "submit"), output.write(ESC2.showCursor), resolve(result === cancelled ? result : items.filter((i) => selected.has(i.value)).map((i) => i.value));
    }, nextGroup = (direction) => {
      for (let i = cursor + direction;i >= 0 && i < rows.length; i += direction)
        if (rows[i].kind === "group")
          return cursor = i;
    }, onKey = (str, key) => {
      let name = key?.name;
      if (key?.ctrl && name === "c" || name === "escape" || str === "q")
        return finish(cancelled);
      if (name === "return" || name === "enter")
        return finish([...selected]);
      if (name === "up" || str === "k")
        cursor = (cursor - 1 + rows.length) % rows.length;
      else if (name === "down" || str === "j")
        cursor = (cursor + 1) % rows.length;
      else if (name === "right" || name === "tab")
        nextGroup(1);
      else if (name === "left")
        nextGroup(-1);
      else if (name === "space")
        toggleRow(selected, rows[cursor]);
      else if (str === "a" || key?.ctrl && name === "a")
        toggleAll(selected, items);
      else if (name === "pagedown")
        cursor = Math.min(rows.length - 1, cursor + visibleRows());
      else if (name === "pageup")
        cursor = Math.max(0, cursor - visibleRows());
      else
        return;
      render("active");
    };
    input.on("keypress", onKey), render("active");
  });
}

// src/cli.ts
var BREW = "/opt/homebrew/bin/brew", HOMEBREW_INSTALL = "https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh", ROOT = join2(dirname(fileURLToPath(import.meta.url)), ".."), DOTFILES = "ohong/dotfiles", HELP = `Set up a new Mac.

Usage:
  npx ohong/mac-setup          pick apps and install them
  npx ohong/mac-setup config   bring over macOS settings, command-line tools and dotfiles

Options:
  --full       set up an everyday Mac, without asking what the Mac is for
  --minimal    set up an agent box
  -y, --yes    ask nothing (needs --full or --minimal)
  --dry-run    show what would happen, and change nothing`;
function bail(message) {
  cancel(message), process.exit(130);
}
async function askWhatFor(everyday, agent) {
  let choice = await select({
    message: "What is this Mac for?",
    options: [
      { value: !1, label: "Everyday Mac", hint: everyday },
      { value: !0, label: "Agent box", hint: agent }
    ]
  });
  if (isCancel(choice))
    bail("Nothing changed.");
  return choice;
}
async function config(minimal, yes, dryRun) {
  intro(pc.bgCyan(pc.black(" mac-setup config "))), log.info("Brings over macOS settings, command-line tools and dotfiles. Installs Nix if it's missing."), minimal ??= await askWhatFor("settings and all command-line tools", "fewer tools, SSH on, never sleeps");
  let current = spawnSync2("scutil", ["--get", "LocalHostName"], { encoding: "utf8" }).stdout?.trim() || "mac", name = current, withDotfiles = !0;
  if (!yes) {
    let answer = await text({
      message: "What should this Mac be called on your network?",
      initialValue: current,
      validate: (value) => /^[A-Za-z0-9-]+$/.test(value ?? "") ? void 0 : "Use letters, numbers and dashes."
    });
    if (isCancel(answer))
      bail("Nothing changed.");
    name = answer;
    let link = await confirm({ message: `Link dotfiles from ${DOTFILES}? It's private, so you'll sign in to GitHub.` });
    if (isCancel(link))
      bail("Nothing changed.");
    withDotfiles = link;
  }
  let args = [minimal ? "agent" : "everyday", name, withDotfiles ? DOTFILES : ""];
  if (dryRun)
    return outro(`Dry run: nothing changed. This would set up "${name}" as ${minimal ? "an agent box" : "an everyday Mac"}, ${withDotfiles ? "with" : "without"} dotfiles.`);
  outro("Starting. You'll be asked for your password."), process.exitCode = spawnSync2("/bin/bash", [join2(ROOT, "config.sh"), ...args], { stdio: "inherit" }).status ?? 1;
}
async function main() {
  let { values: flags, positionals } = parseArgs({
    allowPositionals: !0,
    options: {
      minimal: { type: "boolean", default: !1 },
      full: { type: "boolean", default: !1 },
      yes: { type: "boolean", short: "y", default: !1 },
      "dry-run": { type: "boolean", default: !1 },
      help: { type: "boolean", short: "h", default: !1 }
    }
  });
  if (flags.help) {
    console.log(HELP);
    return;
  }
  let command = positionals[0] ?? "apps";
  if (positionals.length > 1 || !["apps", "config"].includes(command))
    throw Error(`Unknown command: ${positionals.join(" ")}. Try --help.`);
  let dryRun = flags["dry-run"];
  if (!dryRun && (process.platform !== "darwin" || process.arch !== "arm64"))
    throw Error("mac-setup works on Apple silicon Macs only.");
  let minimal = flags.full ? !1 : flags.minimal ? !0 : void 0;
  if (flags.yes ? minimal === void 0 : !isTTY || !process.stdin.isTTY)
    throw Error("Without a terminal to ask in, pass --yes with --minimal or --full.");
  if (command === "config")
    return config(minimal, flags.yes, dryRun);
  let catalog = loadCatalog(ROOT);
  intro(pc.bgCyan(pc.black(" mac-setup "))), minimal ??= await askWhatFor(`all ${appsFor(catalog, !1).length} apps`, `${appsFor(catalog, !0).length} essentials and agent tools`);
  let apps = appsFor(catalog, minimal), installed = detectInstalled(apps), chosen = apps.map((app) => app.id);
  if (!flags.yes) {
    let picked = await pickApps({
      message: "Choose the apps to install",
      items: apps.map((app) => ({
        value: app.id,
        label: app.name,
        hint: app.desc,
        group: app.category,
        tag: installed.has(app.id) ? "installed" : app.mas ? "App Store" : void 0
      })),
      initialSelected: chosen,
      footnote: "Apps you already have are left alone."
    });
    if (picked === cancelled)
      bail("Nothing installed.");
    chosen = picked;
  }
  let toInstall = apps.filter((app) => chosen.includes(app.id) && !installed.has(app.id));
  if (toInstall.length === 0)
    return outro("Nothing to install.");
  if (log.info(`Installing ${pc.green(String(toInstall.length))}: ${pc.dim(toInstall.map((a) => a.name).join(", "))}`), dryRun)
    return outro("Dry run: nothing was installed.");
  if (!flags.yes && toInstall.some((app) => app.mas)) {
    let signedIn = await confirm({ message: "Some of these come from the App Store. Are you signed in to it?", initialValue: !1 });
    if (isCancel(signedIn) || !signedIn)
      bail("Sign in to the App Store, or uncheck its apps, then run this again.");
  }
  if (!existsSync2(BREW)) {
    if (log.step("Installing Homebrew first"), spawnSync2("/bin/bash", ["-c", `set -o pipefail; s="$(curl -fsSL ${HOMEBREW_INSTALL})" && /bin/bash -c "$s"`], { stdio: "inherit" }).status !== 0 || !existsSync2(BREW))
      throw Error("Homebrew did not install. Run this again to retry.");
  }
  let dir = mkdtempSync(join2(tmpdir(), "mac-setup-")), brewfile = join2(dir, "Brewfile");
  writeFileSync(brewfile, brewfileFor(toInstall));
  let result = spawnSync2(BREW, ["bundle", "install", "--no-upgrade", `--file=${brewfile}`], {
    stdio: "inherit",
    env: { ...process.env, PATH: `${dirname(BREW)}:${process.env.PATH ?? ""}` }
  });
  rmSync(dir, { recursive: !0 });
  let now = detectInstalled(toInstall), missing = toInstall.filter((app) => !now.has(app.id));
  if (missing.length)
    log.warn(`Not installed: ${missing.map((a) => a.name).join(", ")}. Run this again to retry.`);
  outro(`${toInstall.length - missing.length} of ${toInstall.length} apps installed.`), process.exitCode = missing.length || result.status !== 0 ? 1 : 0;
}
main().catch((error) => {
  log.error(error instanceof Error ? error.message : String(error)), process.exit(1);
});
