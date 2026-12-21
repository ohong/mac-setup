import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

export interface App {
  id: string;
  name: string;
  desc: string;
  category: string;
  /** Homebrew cask. Every app has this or `mas`. */
  cask?: string;
  /** App Store id. */
  mas?: number;
  /** Name in /Applications, without .app. Used to spot apps already installed. */
  app?: string;
  /** Part of the short list for Macs that mostly run coding agents. */
  minimal?: boolean;
}

export interface Catalog {
  categories: string[];
  apps: App[];
}

export function loadCatalog(repo: string): Catalog {
  const catalog = JSON.parse(readFileSync(join(repo, "catalog.json"), "utf8")) as Catalog;
  for (const app of catalog.apps) {
    if (!catalog.categories.includes(app.category)) {
      throw new Error(`catalog.json: ${app.id} has unknown category "${app.category}"`);
    }
    if (!app.cask && !app.mas) throw new Error(`catalog.json: ${app.id} needs a cask or a mas id`);
  }
  return catalog;
}

/** The apps on offer, in category order. */
export const appsFor = (catalog: Catalog, minimal: boolean): App[] =>
  catalog.categories.flatMap((category) =>
    catalog.apps.filter((app) => app.category === category && (!minimal || app.minimal)),
  );

function run(cmd: string[]): string {
  // A missing tool, as on a fresh Mac, sets result.error and a null status.
  const result = spawnSync(cmd[0]!, cmd.slice(1), { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  return result.status === 0 ? result.stdout : "";
}

// A new Mac's shell may not have Homebrew on PATH yet.
const tool = (name: string) => {
  const brewed = `/opt/homebrew/bin/${name}`;
  return existsSync(brewed) ? brewed : name;
};

/** A Brewfile that installs exactly these apps. */
export const brewfileFor = (apps: App[]): string =>
  apps
    .map((app) => (app.cask ? `cask ${JSON.stringify(app.cask)}` : `mas ${JSON.stringify(app.name)}, id: ${app.mas}`))
    .join("\n") + "\n";

/** Ids of apps already on this Mac: by bundle in /Applications, Homebrew cask, or App Store id. */
export function detectInstalled(apps: App[]): Set<string> {
  const casks = new Set(run([tool("brew"), "list", "--cask", "-1"]).split("\n").filter(Boolean));
  const masIds = new Set(
    run([tool("mas"), "list"])
      .split("\n")
      .map((line) => Number(line.trim().split(/\s+/)[0]))
      .filter(Boolean),
  );
  const bundleDirs = ["/Applications", join(homedir(), "Applications")];

  const installed = new Set<string>();
  for (const app of apps) {
    const hasBundle = app.app && bundleDirs.some((dir) => existsSync(join(dir, `${app.app}.app`)));
    if (hasBundle || (app.cask && casks.has(app.cask)) || (app.mas && masIds.has(app.mas))) {
      installed.add(app.id);
    }
  }
  return installed;
}
