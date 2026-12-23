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
export PATH="/opt/homebrew/bin:$PATH"

say() { printf '\n\033[1;36m==> %s\033[0m\n' "$*"; }

[ "$(uname -sm)" = "Darwin arm64" ] || { echo "This needs a Mac with Apple silicon." >&2; exit 1; }
[ "$(id -u)" != 0 ] || { echo "Run this without sudo. It asks for your password when it needs it." >&2; exit 1; }

if ! command -v brew >/dev/null; then
  say "Installing Homebrew"
  installer="$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
  /bin/bash -c "$installer"
fi

say "Getting mac-setup"
if [ -d "$repo/.git" ]; then
  git -C "$repo" pull --ff-only || echo "Could not update $repo. Using it as it is."
else
  git clone https://github.com/ohong/mac-setup "$repo"
fi

if [ -n "$dotfiles" ] && [ ! -d "$dev/dotfiles" ]; then
  say "Getting your dotfiles from $dotfiles"
  command -v gh >/dev/null || brew install gh
  gh auth status --hostname github.com >/dev/null 2>&1 ||
    gh auth login --hostname github.com --git-protocol https --web
  gh repo clone "$dotfiles" "$dev/dotfiles"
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

say "Done. Log out and back in for every setting to take effect."
echo "What only you can do, like signing in to apps: https://github.com/ohong/mac-setup/blob/main/MANUAL.md"
