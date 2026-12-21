# mac-setup

Set up the apps on a new Mac with one command. You get a checklist of the apps
I use, grouped by category, with a line on what each one does. Uncheck what you
don't want, press enter, and it installs the rest.

```sh
npx ohong/mac-setup
```

## On a brand-new Mac

`npx` comes with Node.js, which a new Mac doesn't have. Run this instead. It
installs [Homebrew](https://brew.sh) and Node first, then opens the same
checklist:

```sh
curl -fsSL https://raw.githubusercontent.com/ohong/mac-setup/main/install.sh | bash
```

## What happens when you run it

1. It asks what the Mac is for. **Everyday Mac** offers all 43 apps.
   **Agent box** offers 22: the essentials for a Mac that mostly runs coding
   agents.
2. It shows the checklist, with everything selected. Apps you already have are
   marked.
3. It installs your picks with Homebrew, or from the App Store for the few apps
   that only live there. Homebrew may ask for your password.

It only installs apps. It doesn't remove anything, change your macOS settings,
or touch apps you already have. If something fails, run it again and it picks up
what's missing.

You need a Mac with Apple silicon (M1 or later). For App Store apps, sign in to
the App Store first. Paid apps need to be bought already.

## Options

| Option | What it does |
|---|---|
| `--full` | Start from all 43 apps, without asking what the Mac is for |
| `--minimal` | Start from the 22 agent box apps |
| `--yes` | Install without asking anything. Needs `--full` or `--minimal` |
| `--dry-run` | Show what would be installed, and install nothing |

For example: `npx ohong/mac-setup --minimal --dry-run`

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

Fork the repo and edit [`catalog.json`](catalog.json). Each app is one line:

```json
{"id": "zed", "name": "Zed", "desc": "Fast code editor", "category": "Development", "cask": "zed", "app": "Zed", "minimal": true}
```

- `cask` is the app's Homebrew name. Find it with `brew search <name>`. For an
  App Store app, use `mas` with its App Store id instead.
- `app` is its name in the Applications folder, used to tell whether you already
  have it.
- `minimal` adds it to the agent box list.

Then run `npx <your-github-name>/mac-setup`. Update the address in `install.sh`
too if you want the brand-new Mac command to use your fork.

To change the code in `src/`, use [Bun](https://bun.sh): `bun install`, then
`bun test` and `bun run build`. Commit `dist/cli.js`, because that built file is
what `npx` runs.

## Credits

The prompts use [clack](https://github.com/bombshell-dev/clack). The checklist is
modeled on the one in [vercel-labs/skills](https://github.com/vercel-labs/skills).
