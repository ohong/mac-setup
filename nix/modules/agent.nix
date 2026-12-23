# An agent box: always on and reachable over SSH. Not for a laptop you carry.
{ lib, ... }:

{
  services.openssh.enable = true;

  power = {
    sleep = {
      computer = "never";
      harddisk = "never";
      display = 10;
    };
    restartAfterFreeze = true;
  };

  # Restart after a power cut. MacBooks don't support this, and nix-darwin's own
  # option stops the whole setup there, so set it directly and carry on.
  system.activationScripts.power.text = lib.mkAfter ''
    /usr/sbin/systemsetup -setRestartPowerFailure on >/dev/null 2>&1 || true
  '';
}
