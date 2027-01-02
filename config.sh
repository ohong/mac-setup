#!/bin/bash
# Bring over macOS settings, command-line tools and dotfiles with nix-darwin.
# `npx ohong/mac-setup config` asks the questions, then runs this. Safe to re-run.
#
#   config.sh <everyday|agent> <computer name> <dotfiles repo, or "">
set -euo pipefail

setup="$1" name="$2" dotfiles="$3"
[[ "$name" =~ ^[A-Za-z0-9-]+$ ]] || { echo "A computer name can only use letters, numbers and dashes." >&2; exit 1; }
dev="$HOME/dev"
repo="$dev/mac-setup"
# Agent skills to link for Claude Code and Codex. Set up along with the dotfiles.
skill_repos=(ohong/skills ohong/ostack)
export PATH="/opt/homebrew/bin:$PATH"

say() { printf '\n\033[1;36m==> %s\033[0m\n' "$*"; }

[ "$(uname -sm)" = "Darwin arm64" ] || { echo "This needs a Mac with Apple silicon." >&2; exit 1; }
[ "$(id -u)" != 0 ] || { echo "Run this without sudo. It asks for your password when it needs it." >&2; exit 1; }

if ! command -v brew >/dev/null; then
  say "Installing Homebrew"
  installer="$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
  /bin/bash -c "$installer"
fi

# Bring a checkout up to date, but never touch local changes that are in the way.
update() {
  git -C "$1" pull --ff-only || echo "Could not update $1. Using it as it is."
}

say "Getting mac-setup"
if [ -d "$repo/.git" ]; then
  update "$repo"
else
  git clone https://github.com/ohong/mac-setup "$repo"
fi

if [ -n "$dotfiles" ]; then
  say "Getting your dotfiles from $dotfiles"
  command -v gh >/dev/null || brew install gh
  gh auth status --hostname github.com >/dev/null 2>&1 ||
    gh auth login --hostname github.com --git-protocol https --web
  if [ -d "$dev/dotfiles" ]; then
    update "$dev/dotfiles"
  else
    gh repo clone "$dotfiles" "$dev/dotfiles"
  fi
fi

nix_profile=/nix/var/nix/profiles/default
if [ ! -x "$nix_profile/bin/nix" ] && ! command -v nix >/dev/null; then
  say "Installing Nix"
  curl -fsSL https://install.lix.systems/lix | sh -s -- install --no-confirm
fi
# shellcheck disable=SC1091
if [ -e "$nix_profile/etc/profile.d/nix-daemon.sh" ]; then
  set +u
  . "$nix_profile/etc/profile.d/nix-daemon.sh"
  set -u
fi
export NIX_CONFIG="experimental-features = nix-command flakes"

printf '{ "user": "%s", "hostName": "%s" }\n' "$(id -un)" "$name" >"$repo/nix/machine.json"

# nix-darwin will not replace files it did not create.
for file in /etc/bashrc /etc/zshrc /etc/zshenv /etc/zprofile /etc/nix/nix.conf; do
  if [ -f "$file" ] && [ ! -L "$file" ] && [ ! -e "$file.before-nix-darwin" ]; then
    sudo mv "$file" "$file.before-nix-darwin"
  fi
done

say "Applying the $setup setup. The first run takes a while."
rebuild="$(nix build --no-link --print-out-paths "path:$repo/nix#darwin-rebuild")"
sudo env NIX_CONFIG="$NIX_CONFIG" "$rebuild/bin/darwin-rebuild" switch --flake "path:$repo/nix#$setup"

# From here on, a failed download should not hide that the setup worked.
if ! command -v claude >/dev/null && [ ! -x "$HOME/.local/bin/claude" ]; then
  say "Installing Claude Code"
  curl -fsSL https://claude.ai/install.sh | bash || echo "Claude Code did not install."
fi

if [ -n "$dotfiles" ]; then
  say "Linking agent skills"
  for skills in "${skill_repos[@]}"; do
    checkout="$dev/${skills#*/}"
    if [ -d "$checkout" ]; then
      update "$checkout"
    else
      gh repo clone "$skills" "$checkout" || continue
    fi
    for agent in agents claude; do
      /usr/bin/python3 "$checkout/scripts/link-skills.py" --agents "$agent" >/dev/null ||
        echo "Some skills from $skills were not linked for $agent."
    done
  done
  [[ "$(gh extension list)" == *gh-stack* ]] || gh extension install github/gh-stack ||
    echo "The gh-stack extension did not install."
fi

say "Connecting agents to Executor"
"$repo/executor.sh" || echo "Executor is not connected. Run $repo/executor.sh to retry."

say "Done. Log out and back in for every setting to take effect."
echo "What only you can do, like signing in to apps: https://github.com/ohong/mac-setup/blob/main/MANUAL.md"
