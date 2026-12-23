# Every Mac: Nix itself, the account, Touch ID, command-line tools and fonts.
{ pkgs, user, hostName, ... }:

{
  nixpkgs.hostPlatform = "aarch64-darwin";
  nixpkgs.config.allowUnfree = true;

  nix.settings = {
    experimental-features = [ "nix-command" "flakes" ];
    trusted-users = [ "@admin" ];
  };
  nix.optimise.automatic = true;
  nix.gc = {
    automatic = true;
    interval = { Weekday = 0; Hour = 3; Minute = 0; };
    options = "--delete-older-than 30d";
  };

  system.primaryUser = user;
  users.users.${user}.home = "/Users/${user}";

  networking = {
    inherit hostName;
    computerName = hostName;
    localHostName = hostName;
  };

  # Approve sudo with Touch ID.
  security.pam.services.sudo_local.touchIdAuth = true;

  programs.zsh.enable = true;

  # Stable tools. Runtimes and fast-moving CLIs are in mise/config.toml, and
  # tools that nixpkgs lacks or that need Homebrew are in homebrew.nix.
  environment.systemPackages = with pkgs; [
    atuin
    btop
    coreutils
    dust
    ffmpeg
    fzf
    git
    git-lfs
    imagemagick
    jq
    mas
    mise
    ncdu
    neovim
    opencc
    pnpm
    ripgrep
    supabase-cli
    tmux
    uv
    yt-dlp
    zoxide
    zsh-autosuggestions
  ];

  fonts.packages = with pkgs; [
    crimson-pro
    eb-garamond
    jetbrains-mono
    nerd-fonts.jetbrains-mono
  ];

  # Puts the tools mise installs on PATH in every shell.
  environment.systemPath = [ "$HOME/.local/share/mise/shims" ];

  # Set at first install. Changing it does not update anything.
  system.stateVersion = 6;
}
