# The home folder: dotfiles, and the tools mise installs.
#
# Dotfiles stay in their own private repo, cloned to ~/dev/dotfiles by
# config.sh. Its install.sh decides where each file goes.
{ inputs, pkgs, user, ... }:

{
  imports = [ inputs.home-manager.darwinModules.home-manager ];

  home-manager = {
    useGlobalPkgs = true;
    useUserPackages = true;
    # Move files that are in the way aside instead of failing.
    backupFileExtension = "before-mac-setup";

    users.${user} =
      { config, lib, ... }:
      let
        dev = "${config.home.homeDirectory}/dev";
      in
      {
        home.stateVersion = "26.05";

        # On my wired PC keyboard, swap Cmd and Option so they sit where a Mac has
        # them. The key names the keyboard by vendor and product, so no other
        # keyboard is affected.
        targets.darwin.currentHostDefaults.NSGlobalDomain."com.apple.keyboard.modifiermapping.1046-291-0" =
          let
            leftOption = 30064771298;
            leftCommand = 30064771299;
            rightOption = 30064771302;
            rightCommand = 30064771303;
            swap = from: to: {
              HIDKeyboardModifierMappingSrc = from;
              HIDKeyboardModifierMappingDst = to;
            };
          in
          [
            (swap leftOption leftCommand)
            (swap leftCommand leftOption)
            (swap rightOption rightCommand)
            (swap rightCommand rightOption)
          ];

        # A link to the checkout, so `mise use -g <tool>` edits the repo.
        xdg.configFile."mise/config.toml".source =
          config.lib.file.mkOutOfStoreSymlink "${dev}/mac-setup/mise/config.toml";

        home.activation = {
          linkDotfiles = lib.hm.dag.entryAfter [ "linkGeneration" ] ''
            if [ -x "${dev}/dotfiles/install.sh" ]; then
              run "${dev}/dotfiles/install.sh"
            else
              echo "No dotfiles at ${dev}/dotfiles, skipping them."
            fi
          '';

          # A download that fails should not undo the rest of the setup.
          installTools = lib.hm.dag.entryAfter [ "linkDotfiles" ] ''
            PATH="${pkgs.git}/bin:${pkgs.uv}/bin:$PATH" run ${pkgs.mise}/bin/mise install --yes \
              || echo "Some tools did not install. Run 'mise install' to retry."
          '';
        };
      };
  };
}
