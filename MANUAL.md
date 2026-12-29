# What only you can do

macOS and most apps need a person for these, so the two commands leave them to
you.

## Before you start

- [ ] Finish the macOS setup assistant and create your account.
- [ ] Sign in to iCloud and the App Store.
- [ ] To set the Mac up over SSH, turn on System Settings → General → Sharing →
      Remote Login.

## After both commands

- [ ] Log out and back in, so every setting takes effect.
- [ ] Turn on FileVault in System Settings → Privacy & Security. On an agent box,
      think first: after a restart, someone has to unlock the disk.
- [ ] Sign in to 1Password, and turn on its SSH agent under Settings → Developer.
- [ ] Sign in to Tailscale.
- [ ] Sign in to Raycast and turn on Cloud Sync. It brings your Raycast settings
      and extensions.
- [ ] In Raycast, check that Caps Lock is still your Hyper Key.
- [ ] Sign in to your other apps, and enter licence keys for CleanShot X, DaisyDisk
      and Screen Studio.
- [ ] Turn on "Open at login" in Raycast, Hammerspoon, CleanShot X, Stats and
      CodexBar.
- [ ] Choose your default browser in System Settings → Desktop & Dock.

## Permissions

System Settings → Privacy & Security:

- [ ] **Accessibility:** Raycast, Hammerspoon and CleanShot X.
- [ ] **Screen Recording:** CleanShot X and Screen Studio.
- [ ] **Full Disk Access:** the terminal app your agents run in.

## Agent tools with their own installers

These update themselves, so install them from their own sites: Cursor CLI, Droid
and Amp. The `config` command installs Claude Code for you.
