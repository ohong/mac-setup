// Pick Mac apps from catalog.json and install them with Homebrew.
// Built to dist/cli.js, which `npx ohong/mac-setup` runs.
import * as p from "@clack/prompts";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { appsFor, brewfileFor, detectInstalled, loadCatalog } from "./catalog.ts";
import { isTTY, pc } from "./color.ts";
import { cancelled, pickApps } from "./picker.ts";

const BREW = "/opt/homebrew/bin/brew";
const HOMEBREW_INSTALL = "https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh";

function bail(message: string): never {
  p.cancel(message);
  process.exit(130);
}

async function main() {
  const { values: flags } = parseArgs({
    options: {
      minimal: { type: "boolean", default: false },
      full: { type: "boolean", default: false },
      yes: { type: "boolean", short: "y", default: false },
      "dry-run": { type: "boolean", default: false },
      help: { type: "boolean", short: "h", default: false },
    },
  });
  if (flags.help) {
    console.log("Pick Mac apps and install them with Homebrew.\n\nUsage: npx ohong/mac-setup [options]\n\n  --minimal   essentials and agent tools\n  --full      everything\n  -y, --yes   install without asking (needs --minimal or --full)\n  --dry-run   show what would be installed");
    return;
  }
  const dryRun = flags["dry-run"];
  if (!dryRun && (process.platform !== "darwin" || process.arch !== "arm64")) {
    throw new Error("This installs apps on Apple silicon Macs only.");
  }
  let minimal: boolean | undefined = flags.full ? false : flags.minimal ? true : undefined;
  if (flags.yes ? minimal === undefined : !isTTY || !process.stdin.isTTY) {
    throw new Error("Without a terminal to ask in, pass --yes with --minimal or --full.");
  }

  const catalog = loadCatalog(join(dirname(fileURLToPath(import.meta.url)), ".."));
  p.intro(pc.bgCyan(pc.black(" mac-setup ")));

  if (minimal === undefined) {
    const choice = await p.select({
      message: "What is this Mac for?",
      options: [
        { value: false, label: "Everyday Mac", hint: `all ${appsFor(catalog, false).length} apps` },
        { value: true, label: "Agent box", hint: `${appsFor(catalog, true).length} essentials and agent tools` },
      ],
    });
    if (p.isCancel(choice)) bail("Nothing installed.");
    minimal = choice;
  }

  const apps = appsFor(catalog, minimal);
  const installed = detectInstalled(apps);
  let chosen = apps.map((app) => app.id);
  if (!flags.yes) {
    const picked = await pickApps({
      message: "Choose the apps to install",
      items: apps.map((app) => ({
        value: app.id,
        label: app.name,
        hint: app.desc,
        group: app.category,
        tag: installed.has(app.id) ? "installed" : app.mas ? "App Store" : undefined,
      })),
      initialSelected: chosen,
      footnote: "Apps you already have are left alone.",
    });
    if (picked === cancelled) bail("Nothing installed.");
    chosen = picked;
  }

  const toInstall = apps.filter((app) => chosen.includes(app.id) && !installed.has(app.id));
  if (toInstall.length === 0) return p.outro("Nothing to install.");
  p.log.info(`Installing ${pc.green(String(toInstall.length))}: ${pc.dim(toInstall.map((a) => a.name).join(", "))}`);
  if (dryRun) return p.outro("Dry run: nothing was installed.");

  if (!flags.yes && toInstall.some((app) => app.mas)) {
    const signedIn = await p.confirm({ message: "Some of these come from the App Store. Are you signed in to it?", initialValue: false });
    if (p.isCancel(signedIn) || !signedIn) bail("Sign in to the App Store, or uncheck its apps, then run this again.");
  }

  // Homebrew talks to the user directly: it may need a password.
  if (!existsSync(BREW)) {
    p.log.step("Installing Homebrew first");
    const setup = spawnSync("/bin/bash", ["-c", `set -o pipefail; s="$(curl -fsSL ${HOMEBREW_INSTALL})" && /bin/bash -c "$s"`], { stdio: "inherit" });
    if (setup.status !== 0 || !existsSync(BREW)) throw new Error("Homebrew did not install. Run this again to retry.");
  }
  const dir = mkdtempSync(join(tmpdir(), "mac-setup-"));
  const brewfile = join(dir, "Brewfile");
  writeFileSync(brewfile, brewfileFor(toInstall));
  const result = spawnSync(BREW, ["bundle", "install", "--no-upgrade", `--file=${brewfile}`], {
    stdio: "inherit",
    env: { ...process.env, PATH: `${dirname(BREW)}:${process.env.PATH ?? ""}` },
  });
  rmSync(dir, { recursive: true });

  const now = detectInstalled(toInstall);
  const missing = toInstall.filter((app) => !now.has(app.id));
  if (missing.length) p.log.warn(`Not installed: ${missing.map((a) => a.name).join(", ")}. Run this again to retry.`);
  p.outro(`${toInstall.length - missing.length} of ${toInstall.length} apps installed.`);
  process.exitCode = missing.length || result.status !== 0 ? 1 : 0;
}

main().catch((error: unknown) => {
  p.log.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
