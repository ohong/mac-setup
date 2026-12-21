// A grouped multiselect in clack's visual language, with room clack's own
// groupMultiselect lacks: a description on every row, a marker for apps
// already on this Mac, a live count per category, and a scrolling window
// that fits any terminal. Modeled on vercel-labs/skills' search-multiselect.
import * as readline from "node:readline";
import { Writable } from "node:stream";
import { ESC, pc } from "./color.ts";

export interface PickerItem {
  value: string;
  label: string;
  hint: string;
  group: string;
  /** Shown as a dim tag after the hint, e.g. "installed". */
  tag?: string;
}

export interface PickerOptions {
  message: string;
  items: PickerItem[];
  initialSelected: string[];
  footnote?: string;
  input?: NodeJS.ReadStream;
  output?: NodeJS.WriteStream;
}

export const cancelled = Symbol("cancelled");

type Row = { kind: "group"; group: string; items: PickerItem[] } | { kind: "item"; item: PickerItem };

const S = {
  active: pc.cyan("◆"),
  submit: pc.green("◇"),
  cancel: pc.red("■"),
  bar: pc.gray("│"),
  end: pc.gray("└"),
  on: pc.green("◼"),
  off: pc.dim("◻"),
  partial: pc.yellow("◪"),
  pointer: pc.cyan("❯"),
};

export function buildRows(items: PickerItem[]): Row[] {
  const rows: Row[] = [];
  let group: Extract<Row, { kind: "group" }> | undefined;
  for (const item of items) {
    if (group?.group !== item.group) {
      group = { kind: "group", group: item.group, items: [] };
      rows.push(group);
    }
    group.items.push(item);
    rows.push({ kind: "item", item });
  }
  return rows;
}

/** Space on a group row toggles the whole group: all on unless all are already on. */
export function toggleRow(selected: Set<string>, row: Row): void {
  if (row.kind === "item") {
    if (selected.has(row.item.value)) selected.delete(row.item.value);
    else selected.add(row.item.value);
    return;
  }
  const allOn = row.items.every((item) => selected.has(item.value));
  for (const item of row.items) {
    if (allOn) selected.delete(item.value);
    else selected.add(item.value);
  }
}

export function toggleAll(selected: Set<string>, items: PickerItem[]): void {
  const allOn = items.every((item) => selected.has(item.value));
  for (const item of items) {
    if (allOn) selected.delete(item.value);
    else selected.add(item.value);
  }
}

const truncate = (text: string, width: number) =>
  width <= 1 ? "" : text.length > width ? `${text.slice(0, width - 1)}…` : text;

export function pickApps(options: PickerOptions): Promise<string[] | typeof cancelled> {
  const input = options.input ?? process.stdin;
  const output = options.output ?? process.stdout;
  const { items, message } = options;
  const rows = buildRows(items);
  const selected = new Set(options.initialSelected);
  const labelWidth = Math.max(...items.map((item) => item.label.length)) + 2;
  const hintWidth = Math.max(...items.map((item) => item.hint.length)) + 2;
  const tagWidth = Math.max(0, ...items.map((item) => item.tag?.length ?? 0));

  let cursor = 1; // first app, not its group header
  let scroll = 0;
  let lastHeight = 0;

  const columns = () => (output.columns && output.columns > 0 ? output.columns : 80);
  const visibleRows = () => Math.max(6, Math.min(rows.length, (output.rows || 30) - 12));

  const renderRow = (row: Row, isCursor: boolean): string => {
    const pointer = isCursor ? S.pointer : " ";
    if (row.kind === "group") {
      const on = row.items.filter((item) => selected.has(item.value)).length;
      const box = on === row.items.length ? S.on : on === 0 ? S.off : S.partial;
      const title = isCursor ? pc.underline(pc.bold(row.group)) : pc.bold(row.group);
      return `${S.bar} ${pointer} ${box} ${title} ${pc.dim(`${on}/${row.items.length}`)}`;
    }
    const { item } = row;
    const isOn = selected.has(item.value);
    const box = isOn ? S.on : S.off;
    const name = item.label.padEnd(labelWidth);
    const styledName = isCursor ? pc.bold(name) : isOn ? name : pc.dim(name);
    // "│ ❯   ◼ " is 8 cells. Hints form one column and tags another, and the
    // row never wraps, so the redraw can count lines.
    const room = Math.min(hintWidth, columns() - 8 - labelWidth - tagWidth - 1);
    const hint = pc.dim(truncate(item.hint, room).padEnd(room));
    const tag = item.tag === "App Store" ? pc.cyan(item.tag) : (item.tag ?? "");
    return `${S.bar} ${pointer}   ${box} ${styledName}${hint}${pc.dim(tag)}`;
  };

  const render = (state: "active" | "submit" | "cancel") => {
    const lines: string[] = [];
    const icon = state === "active" ? S.active : state === "submit" ? S.submit : S.cancel;
    lines.push(S.bar, `${icon}  ${pc.bold(message)}`);

    if (state === "active") {
      const height = visibleRows();
      if (cursor < scroll) scroll = cursor;
      if (cursor >= scroll + height) scroll = cursor - height + 1;
      lines.push(
        `${S.bar}  ${pc.dim("↑↓ move · space toggle · → next group · a all · enter confirm")}`,
      );
      lines.push(scroll > 0 ? `${S.bar}   ${pc.dim(`↑ ${scroll} more`)}` : S.bar);
      rows.slice(scroll, scroll + height).forEach((row, i) => lines.push(renderRow(row, scroll + i === cursor)));
      const below = rows.length - scroll - height;
      lines.push(below > 0 ? `${S.bar}   ${pc.dim(`↓ ${below} more`)}` : S.bar);

      const skipped = items.filter((item) => !selected.has(item.value));
      const count = `${pc.green(String(items.length - skipped.length))} of ${items.length} apps selected`;
      const skipNote = skipped.length
        ? pc.dim(` · skipping ${truncate(skipped.map((s) => s.label).join(", "), columns() - 40)}`)
        : "";
      lines.push(`${S.bar}  ${count}${skipNote}`);
      if (options.footnote) lines.push(`${S.end}  ${pc.dim(options.footnote)}`);
      else lines.push(S.end);
    } else if (state === "submit") {
      const skipped = items.length - selected.size;
      lines.push(
        `${S.bar}  ${pc.dim(`${selected.size} selected${skipped ? `, ${skipped} skipped` : ""}`)}`,
      );
    } else {
      lines.push(`${S.bar}  ${pc.dim(pc.strikethrough("cancelled"))}`);
    }

    output.write(`${ESC.up(lastHeight)}${ESC.clearDown}${lines.join("\n")}\n`);
    lastHeight = lines.length;
  };

  return new Promise((resolve) => {
    const rl = readline.createInterface({
      input,
      output: new Writable({ write: (_c, _e, done) => done() }),
      terminal: false,
    });
    if (input.isTTY) input.setRawMode(true);
    readline.emitKeypressEvents(input, rl);
    output.write(ESC.hideCursor);

    const finish = (result: string[] | typeof cancelled) => {
      input.removeListener("keypress", onKey);
      if (input.isTTY) input.setRawMode(false);
      rl.close();
      input.pause();
      render(result === cancelled ? "cancel" : "submit");
      output.write(ESC.showCursor);
      // Keep catalog order, not toggle order.
      resolve(result === cancelled ? result : items.filter((i) => selected.has(i.value)).map((i) => i.value));
    };

    const nextGroup = (direction: 1 | -1) => {
      for (let i = cursor + direction; i >= 0 && i < rows.length; i += direction) {
        if (rows[i]!.kind === "group") return (cursor = i);
      }
    };

    const onKey = (str: string | undefined, key: readline.Key | undefined) => {
      const name = key?.name;
      if ((key?.ctrl && name === "c") || name === "escape" || str === "q") return finish(cancelled);
      if (name === "return" || name === "enter") return finish([...selected]);
      if (name === "up" || str === "k") cursor = (cursor - 1 + rows.length) % rows.length;
      else if (name === "down" || str === "j") cursor = (cursor + 1) % rows.length;
      else if (name === "right" || name === "tab") nextGroup(1);
      else if (name === "left") nextGroup(-1);
      else if (name === "space") toggleRow(selected, rows[cursor]!);
      else if (str === "a" || (key?.ctrl && name === "a")) toggleAll(selected, items);
      else if (name === "pagedown") cursor = Math.min(rows.length - 1, cursor + visibleRows());
      else if (name === "pageup") cursor = Math.max(0, cursor - visibleRows());
      else return;
      render("active");
    };

    input.on("keypress", onKey);
    render("active");
  });
}
