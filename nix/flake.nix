{
  description = "macOS settings, command-line tools and dotfiles for a new Mac";

  inputs = {
    # Pinned by flake.lock. `nix flake update` moves the pins forward.
    nixpkgs.url = "github:NixOS/nixpkgs/nixpkgs-unstable";

    nix-darwin.url = "github:nix-darwin/nix-darwin/master";
    nix-darwin.inputs.nixpkgs.follows = "nixpkgs";

    home-manager.url = "github:nix-community/home-manager";
    home-manager.inputs.nixpkgs.follows = "nixpkgs";
  };

  outputs =
    inputs@{ nix-darwin, ... }:
    let
      # Facts about this Mac, written by config.sh and ignored by git. config.sh
      # passes this folder as a `path:` flake, so Nix sees the ignored file.
      machine =
        if builtins.pathExists ./machine.json then
          builtins.fromJSON (builtins.readFile ./machine.json)
        else
          { user = "you"; hostName = "mac"; };

      mkMac =
        modules:
        nix-darwin.lib.darwinSystem {
          specialArgs = {
            inherit inputs;
            inherit (machine) user hostName;
          };
          modules = [
            ./modules/common.nix
            ./modules/macos.nix
            ./modules/apps.nix
            ./modules/homebrew.nix
            ./modules/home.nix
          ] ++ modules;
        };
    in
    {
      darwinConfigurations = {
        everyday = mkMac [ ./modules/everyday.nix ];
        agent = mkMac [ ./modules/agent.nix ];
      };

      # The pinned darwin-rebuild, so the first run uses the same version as later ones.
      packages.aarch64-darwin.darwin-rebuild = nix-darwin.packages.aarch64-darwin.darwin-rebuild;
    };
}
