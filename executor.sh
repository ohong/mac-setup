#!/bin/bash
# Connect Claude Code and Codex on this Mac to Executor (https://executor.sh).
#
# One Mac, the hub, runs Executor and holds every connected account. Agents on
# the other Macs reach it over SSH, so nothing listens on the network and no
# keys are copied around. config.sh runs this. Safe to re-run on its own.
set -euo pipefail

# The hub's computer name, and the name the other Macs use in `ssh <name>`.
hub=mini
path="$HOME/.local/share/mise/shims:$HOME/.bun/bin:$HOME/.local/bin:/opt/homebrew/bin"
export PATH="$path:$PATH"
# Expanded on the hub, where Executor runs. It needs Node on PATH.
bridge='PATH=$HOME/.local/share/mise/shims:/opt/homebrew/bin:$PATH exec $HOME/.bun/bin/executor mcp'

if [ "$(scutil --get LocalHostName)" = "$hub" ]; then
  # Agents share the running hub, so leave an installed version alone.
  # `executor upgrade` moves it forward.
  if [ ! -x "$HOME/.bun/bin/executor" ]; then
    bun add -g executor@beta
    # The Keychain can be locked when the hub is only used over SSH.
    executor service set env EXECUTOR_KEY_STORAGE file
  fi

  # Executor does not start with the computer. Start it at login, and check every
  # five minutes that it is still up. `service start` does nothing if it is.
  label=com.ohong.executor
  plist="$HOME/Library/LaunchAgents/$label.plist"
  mkdir -p "$HOME/Library/LaunchAgents"
  cat >"$plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>Label</key><string>$label</string>
<key>ProgramArguments</key><array><string>$HOME/.bun/bin/executor</string><string>service</string><string>start</string></array>
<key>EnvironmentVariables</key><dict><key>PATH</key><string>$path:/usr/bin:/bin:/usr/sbin:/sbin</string></dict>
<key>RunAtLoad</key><true/>
<key>StartInterval</key><integer>300</integer>
<key>AbandonProcessGroup</key><true/>
<key>StandardOutPath</key><string>$HOME/Library/Logs/executor.log</string>
<key>StandardErrorPath</key><string>$HOME/Library/Logs/executor.log</string>
</dict></plist>
PLIST
  launchctl bootout "gui/$(id -u)/$label" 2>/dev/null || true
  launchctl bootstrap "gui/$(id -u)" "$plist"

  command=(/bin/sh -c "$bridge")
else
  # Agents run unattended, so never wait for a password or for 1Password.
  ssh=(ssh -T -o BatchMode=yes -o ConnectTimeout=10 -o IdentityAgent=none "$hub")
  "${ssh[@]}" true || {
    echo "Can't reach $hub over SSH with a key file. MANUAL.md says how to set that up." >&2
    exit 1
  }
  command=("${ssh[@]}" "$bridge")
fi

if command -v claude >/dev/null; then
  claude mcp remove -s user executor >/dev/null 2>&1 || true
  claude mcp add -s user executor -- "${command[@]}"
fi

if command -v codex >/dev/null; then
  codex mcp add executor -- "${command[@]}"
  # Codex gives up on a slow server sooner than a waking laptop needs.
  config="${CODEX_HOME:-$HOME/.codex}/config.toml"
  updated="$(awk '
    /^\[/ { inside = ($0 == "[mcp_servers.executor]") }
    inside && /^startup_timeout_sec/ { next }
    { print }
    $0 == "[mcp_servers.executor]" { print "startup_timeout_sec = 60" }
  ' "$config")"
  printf '%s\n' "$updated" >"$config"
fi
