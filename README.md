# mac-setup

Set up a new Mac the way I like it, with two commands. The first installs apps.
The second brings over macOS settings, command-line tools and dotfiles.

```sh
npx ohong/mac-setup          # 1. apps
npx ohong/mac-setup config   # 2. settings, tools and dotfiles
```

Both ask a couple of questions first, and you can run either one again at any
time. You need a Mac with Apple silicon (M1 or later).

## On a brand-new Mac

`npx` comes with Node.js, which a new Mac doesn't have. Run this first. It
installs [Homebrew](https://brew.sh) and Node, then opens the app checklist:

```sh
curl -fsSL https://raw.githubusercontent.com/ohong/mac-setup/main/install.sh | bash
```

Then open a new terminal window for the second command. [MANUAL.md](MANUAL.md)
lists the few things only you can do, like signing in to apps.

## 1. Apps

You get a checklist of the apps I use, grouped by category, with a line on what
each one does. Everything starts selected. Uncheck what you don't want, press
enter, and it installs the rest with Homebrew or the App Store.

It only installs apps. It doesn't remove anything or touch apps you already
have. For App Store apps, sign in to the App Store first. Paid apps need to be
bought already.

## 2. Settings, tools and dotfiles

This uses [nix-darwin](https://github.com/nix-darwin/nix-darwin), which reads the
files in [`nix/`](nix) and makes the Mac match them. It installs Nix if it's
missing, then sets up:

- **macOS:** the Dock, Finder, keyboard, trackpad, hot corners, screenshots,
  keyboard shortcuts, the firewall, and Touch ID for `sudo`.
- **App settings:** CleanShot X, Stats, CodexBar, Rex, Tailscale and Activity Monitor,
  plus a shortcut for the Claude and ChatGPT sidebars.
- **Command-line tools** and fonts, plus Node, Python, Bun, Go and similar through
  [mise](https://mise.jdx.dev).
- **Dotfiles:** shell, Git, editor and agent configs, from a separate private
  repo, plus my agent skills. You can skip this.
- **Claude Code**, if you don't have it.
- **[Executor](https://executor.sh)** for Claude Code and Codex. One Mac, `mini`, runs
  it and holds the accounts you connect. Agents on the others reach it over SSH.

It changes settings you already have. Files it needs to replace are kept next to
the originals with an ending like `.before-nix-darwin` or `.bak`. To undo the last
run's system changes, use `sudo darwin-rebuild --rollback`. That doesn't put
back macOS preferences or remove Homebrew tools.

## Everyday Mac or agent box?

Both commands ask what the Mac is for:

| | Everyday Mac | Agent box |
|---|---|---|
| For | Your main computer | A Mac that stays on and runs coding agents |
| Apps | All 43 | 22 essentials |
| Command-line tools | All of them | The basics |
| Always on, with SSH | No | Yes |

## Set up a Mac from another one

Turn on Remote Login on the new Mac, connect, and run the same commands there:

```sh
ssh -t you@new-mac
```

## Options

| Option | What it does |
|---|---|
| `--full` | Set up an everyday Mac, without asking what it's for |
| `--minimal` | Set up an agent box |
| `--yes` | Ask nothing. Needs `--full` or `--minimal` |
| `--dry-run` | Show what would happen, and change nothing |

For example: `npx ohong/mac-setup config --minimal --dry-run`

## The apps

### Essentials

| App | What it is | Agent box |
|---|---|---|
| 1Password | Password manager and SSH agent | ✓ |
| 1Password CLI | op command for scripts and agents | ✓ |
| Tailscale | Private network between your devices | ✓ |
| Raycast | Launcher, clipboard and window manager | ✓ |
| Hammerspoon | Lua scripting for macOS automation | ✓ |

### AI and agents

| App | What it is | Agent box |
|---|---|---|
| Claude | Anthropic's desktop app | ✓ |
| ChatGPT | OpenAI's desktop app | ✓ |
| T3 Code | GUI for running coding agents | ✓ |
| Devin | Cognition's agentic IDE | ✓ |
| Antigravity | Google's agent-first IDE | ✓ |
| CodexBar | Menu bar meter for agent usage limits | ✓ |
| Gemini | Google's Gemini desktop app |  |
| Grok Build | xAI's coding agent for the terminal |  |
| Ollama | Run open models locally |  |

### Browsers

| App | What it is | Agent box |
|---|---|---|
| Aside | Browser that agents drive | ✓ |
| Ardia | AI-native browser | ✓ |
| Dia | AI browser from the makers of Arc |  |

### Development

| App | What it is | Agent box |
|---|---|---|
| Zed | Fast code editor | ✓ |
| OrbStack | Docker containers and Linux VMs |  |
| Xcode | Apple's IDE and SDKs |  |
| TestFlight | Install beta builds of apps |  |

### Notes and tasks

| App | What it is | Agent box |
|---|---|---|
| Notion | Docs, wikis and databases |  |
| Notion Calendar | Calendar linked to Notion |  |
| Bear | Markdown notes |  |
| Things | Tasks and projects |  |
| Raindrop.io | Bookmark manager |  |
| Kindle | Read Kindle books |  |

### Communication

| App | What it is | Agent box |
|---|---|---|
| WhatsApp | Messaging |  |
| Telegram | Messaging |  |
| LINE | Messaging |  |
| Discord | Community chat and voice |  |
| Zoom | Video calls |  |

### Media and design

| App | What it is | Agent box |
|---|---|---|
| Blender | 3D modelling and rendering | ✓ |
| CleanShot X | Screenshots and screen recording | ✓ |
| Screen Studio | Polished screen recordings for demos |  |
| Paper | Design canvas that agents can edit |  |
| IINA | Video player |  |

### Utilities

| App | What it is | Agent box |
|---|---|---|
| Blip | Send files between devices | ✓ |
| Stats | CPU, memory and network in the menu bar | ✓ |
| DaisyDisk | See what fills the disk | ✓ |
| AppCleaner | Remove apps and their leftovers | ✓ |
| Mole | Disk cleanup and app uninstaller | ✓ |
| Google Drive | Drive files in Finder | ✓ |

## Make it yours

Fork the repo, then change these files:

| File | What's in it |
|---|---|
| [`catalog.json`](catalog.json) | The apps |
| [`nix/modules/macos.nix`](nix/modules/macos.nix) | macOS settings |
| [`nix/modules/apps.nix`](nix/modules/apps.nix) | Settings for individual apps |
| [`nix/modules/common.nix`](nix/modules/common.nix) | Command-line tools and fonts for every Mac |
| [`nix/modules/homebrew.nix`](nix/modules/homebrew.nix) | Tools that come from Homebrew |
| [`nix/modules/everyday.nix`](nix/modules/everyday.nix), [`agent.nix`](nix/modules/agent.nix) | What only one kind of Mac gets |
| [`mise/`](mise) | Node, Python and other fast-moving tools |
| [`executor.sh`](executor.sh) | Which Mac runs Executor (`hub`) |

Each app in `catalog.json` is one line:

```json
{"id": "zed", "name": "Zed", "desc": "Fast code editor", "category": "Development", "cask": "zed", "app": "Zed", "minimal": true}
```

- `cask` is the app's Homebrew name. Find it with `brew search <name>`. For an
  App Store app, use `mas` with its App Store id instead.
- `app` is its name in the Applications folder, used to tell whether you already
  have it.
- `minimal` adds it to the agent box list.

Then replace `ohong` with your GitHub name in `install.sh`, `config.sh` and
`src/cli.ts`. `config.sh` also lists the skill repos to link. Your dotfiles repo needs an `install.sh` that puts its files in
place.

After you change a file in `nix/` or `mise/` on a Mac that's already set up, run
the `config` command again. Never put passwords, keys or tokens in this repo.

To change the code in `src/`, use [Bun](https://bun.sh): `bun install`, then
`bun run build` and `bun run ci`. Commit `dist/cli.js`, because that built file is
what `npx` runs.

## Credits

The prompts use [clack](https://github.com/bombshell-dev/clack). The checklist is
modeled on the one in [vercel-labs/skills](https://github.com/vercel-labs/skills).
