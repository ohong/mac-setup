// `npx ohong/mac-setup` picks apps from catalog.json and installs them with
// Homebrew. `npx ohong/mac-setup config` runs config.sh. Built to dist/cli.js.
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

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
/** The dotfiles repo `config` offers to link. Forks: point this at yours. */
const DOTFILES = "ohong/dotfiles";

const HELP = `Set up a new Mac.

Usage:
  npx ohong/mac-setup          pick apps and install them
  npx ohong/mac-setup config   bring over macOS settings, command-line tools and dotfiles

Options:
  --full       set up an everyday Mac, without asking what the Mac is for
  --minimal    set up an agent box
  -y, --yes    ask nothing (needs --full or --minimal)
  --dry-run    show what would happen, and change nothing`;

function bail(message: string): never {
  p.cancel(message);
  process.exit(130);
}

async function askWhatFor(everyday: string, agent: string): Promise<boolean> {
  const choice = await p.select({
    message: "What is this Mac for?",
    options: [
      { value: false, label: "Everyday Mac", hint: everyday },
      { value: true, label: "Agent box", hint: agent },
    ],
  });
  if (p.isCancel(choice)) bail("Nothing changed.");
  return choice;
}

/** `config`: ask the questions, then hand over to config.sh. */
async function config(minimal: boolean | undefined, yes: boolean, dryRun: boolean) {
  p.intro(pc.bgCyan(pc.black(" mac-setup config ")));
  p.log.info("Brings over macOS settings, command-line tools and dotfiles. Installs Nix if it's missing.");
  minimal ??= await askWhatFor("settings and all command-line tools", "fewer tools, SSH on, never sleeps");

  const current = spawnSync("scutil", ["--get", "LocalHostName"], { encoding: "utf8" }).stdout?.trim() || "mac";
  let name = current;
  let withDotfiles = true;
  if (!yes) {
    const answer = await p.text({
      message: "What should this Mac be called on your network?",
      initialValue: current,
      validate: (value) => (/^[A-Za-z0-9-]+$/.test(value ?? "") ? undefined : "Use letters, numbers and dashes."),
    });
    if (p.isCancel(answer)) bail("Nothing changed.");
    name = answer;
    const link = await p.confirm({ message: `Link dotfiles from ${DOTFILES}? It's private, so you'll sign in to GitHub.` });
    if (p.isCancel(link)) bail("Nothing changed.");
    withDotfiles = link;
  }

  const args = [minimal ? "agent" : "everyday", name, withDotfiles ? DOTFILES : ""];
  if (dryRun) return p.outro(`Dry run: nothing changed. This would set up "${name}" as ${minimal ? "an agent box" : "an everyday Mac"}, ${withDotfiles ? "with" : "without"} dotfiles.`);
  p.outro("Starting. You'll be asked for your password.");
  process.exitCode = spawnSync("/bin/bash", [join(ROOT, "config.sh"), ...args], { stdio: "inherit" }).status ?? 1;
}

async function main() {
  const { values: flags, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      minimal: { type: "boolean", default: false },
      full: { type: "boolean", default: false },
      yes: { type: "boolean", short: "y", default: false },
      "dry-run": { type: "boolean", default: false },
      help: { type: "boolean", short: "h", default: false },
    },
  });
  if (flags.help) {
    console.log(HELP);
    return;
  }
  const command = positionals[0] ?? "apps";
  if (positionals.length > 1 || !["apps", "config"].includes(command)) throw new Error(`Unknown command: ${positionals.join(" ")}. Try --help.`);
  const dryRun = flags["dry-run"];
  if (!dryRun && (process.platform !== "darwin" || process.arch !== "arm64")) {
    throw new Error("mac-setup works on Apple silicon Macs only.");
  }
  let minimal: boolean | undefined = flags.full ? false : flags.minimal ? true : undefined;
  if (flags.yes ? minimal === undefined : !isTTY || !process.stdin.isTTY) {
    throw new Error("Without a terminal to ask in, pass --yes with --minimal or --full.");
  }

  if (command === "config") return config(minimal, flags.yes, dryRun);

  const catalog = loadCatalog(ROOT);
  p.intro(pc.bgCyan(pc.black(" mac-setup ")));

  minimal ??= await askWhatFor(
    `all ${appsFor(catalog, false).length} apps`,
    `${appsFor(catalog, true).length} essentials and agent tools`,
  );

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
