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

## Executor

- [ ] On every Mac except the hub, let agents reach it without 1Password. Create a
      key file with `ssh-keygen -t ed25519` and an empty passphrase, run
      `ssh-copy-id mini`, then run `~/dev/mac-setup/executor.sh`. If your username
      on the hub is different, set `User` for `mini` in `~/.ssh/config` first.
- [ ] On an agent box that is the hub, turn on automatic login. Executor starts
      when you log in.
- [ ] Connect accounts from any Mac. Run this, open the link it prints within
      five minutes, then choose Apps → Add app:

      ```sh
      ssh -t -L 4312:127.0.0.1:4312 mini 'PATH=~/.local/share/mise/shims:/opt/homebrew/bin:$PATH ~/.bun/bin/executor service pair; read'
      ```

## Permissions

System Settings → Privacy & Security:

- [ ] **Accessibility:** Raycast, Hammerspoon and CleanShot X.
- [ ] **Screen Recording:** CleanShot X and Screen Studio.
- [ ] **Full Disk Access:** the terminal app your agents run in.

## Agent tools with their own installers

These update themselves, so install them from their own sites: Cursor CLI, Droid
and Amp. The `config` command installs Claude Code for you.
