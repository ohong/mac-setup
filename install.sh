#!/bin/bash
# Set up a brand-new Mac: install Homebrew and Node if they are missing, then
# open the app checklist.
#
#   curl -fsSL https://raw.githubusercontent.com/ohong/mac-setup/main/install.sh | bash
set -euo pipefail

main() {
  if [ "$(uname -sm)" != "Darwin arm64" ]; then
    echo "mac-setup needs a Mac with Apple silicon." >&2
    exit 1
  fi
  export PATH="/opt/homebrew/bin:$PATH"

  if ! command -v brew >/dev/null; then
    echo "Installing Homebrew. It will ask for your password."
    local homebrew
    homebrew="$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
    /bin/bash -c "$homebrew" </dev/tty
  fi
  command -v npx >/dev/null || brew install node

  # This script arrives on stdin, so give the checklist the terminal instead.
  npx --yes ohong/mac-setup "$@" <&1
}

main "$@"
