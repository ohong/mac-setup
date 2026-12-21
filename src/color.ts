import { createColors } from "picocolors";

// Color only on a real terminal, and never when NO_COLOR is set
// (https://no-color.org). Pipes and CI logs stay plain.
const env = process.env;
export const isTTY = process.stdout.isTTY === true;
export const colorEnabled =
  !env.NO_COLOR && (!!env.FORCE_COLOR || (isTTY && env.TERM !== "dumb"));

export const pc = createColors(colorEnabled);

const sgr = (code: string) => (colorEnabled ? `\x1b[${code}m` : "");
// 256-color grays that read on light and dark backgrounds.
export const gray = (shade: number, text: string) => `${sgr(`38;5;${shade}`)}${text}${sgr("0")}`;

// Cursor control, only on a terminal.
export const ESC = {
  hideCursor: isTTY ? "\x1b[?25l" : "",
  showCursor: isTTY ? "\x1b[?25h" : "",
  up: (n: number) => (isTTY && n > 0 ? `\x1b[${n}A` : ""),
  clearDown: isTTY ? "\r\x1b[J" : "",
};
