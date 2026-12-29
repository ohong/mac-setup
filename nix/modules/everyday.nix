# An everyday Mac: more tools, and a display that stays on.
{ lib, pkgs, user, ... }:

{
  power.sleep.display = "never";

  # Plugged in, the Mac never sleeps. On battery, it uses Low Power Mode.
  system.activationScripts.power.text = lib.mkAfter ''
    /usr/bin/pmset -c sleep 0 || true
    /usr/bin/pmset -b lowpowermode 1 || true
  '';

  environment.systemPackages = with pkgs; [
    awscli2
    cocoapods
    docker-client
    git-filter-repo
    libavif
    llama-cpp
    openai-whisper
    pandoc
    poppler-utils
    railway
    wrangler
    xcodes
  ];

  homebrew = {
    # Homebrew only loads third-party taps that are marked as trusted.
    taps = [
      { name = "leaperone/smctl"; trusted = true; }
      { name = "steipete/tap"; trusted = true; }
    ];
    brews = [
      "cliproxyapi"
      "herdr"
      "leaperone/smctl/smctl"
      "steipete/tap/birdclaw"
      "summarize"
    ];
    casks = [
      "basictex"
      "devin-cli"
      "gcloud-cli"
    ];
  };

  home-manager.users.${user} =
    { config, ... }:
    {
      xdg.configFile."mise/conf.d/everyday.toml".source =
        config.lib.file.mkOutOfStoreSymlink "${config.home.homeDirectory}/dev/mac-setup/mise/everyday.toml";
    };
}
