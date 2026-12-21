import { expect, test } from "bun:test";
import { join } from "node:path";
import { appsFor, brewfileFor, loadCatalog } from "./catalog.ts";
import { buildRows, toggleRow } from "./picker.ts";

const catalog = loadCatalog(join(import.meta.dir, ".."));

test("catalog ids, casks and App Store ids are unique", () => {
  for (const key of ["id", "cask", "mas"] as const) {
    const values = catalog.apps.map((app) => app[key]).filter((v) => v !== undefined);
    expect(new Set(values).size).toBe(values.length);
  }
});

test("the full list has every app and the minimal list is part of it", () => {
  const full = appsFor(catalog, false);
  const minimal = appsFor(catalog, true);
  expect(full.length).toBe(catalog.apps.length);
  expect(minimal.length).toBeGreaterThan(0);
  expect(minimal.every((app) => full.includes(app))).toBe(true);
});

test("space on a category header toggles the whole category", () => {
  const items = appsFor(catalog, true).map((app) => ({
    value: app.id,
    label: app.name,
    hint: app.desc,
    group: app.category,
  }));
  const rows = buildRows(items);
  const header = rows[0]!;
  if (header.kind !== "group") throw new Error("first row should be a header");
  const selected = new Set(items.map((item) => item.value));
  toggleRow(selected, header); // all on -> all off
  expect(header.items.some((item) => selected.has(item.value))).toBe(false);
  selected.add(header.items[0]!.value);
  toggleRow(selected, header); // partly on -> all on
  expect(header.items.every((item) => selected.has(item.value))).toBe(true);
});

test("the Brewfile lists casks by token and App Store apps by id", () => {
  const apps = catalog.apps.filter((app) => app.id === "zed" || app.id === "mas-bear");
  expect(brewfileFor(apps)).toBe('cask "zed"\nmas "Bear", id: 1091189122\n');
});
