# An agent box: always on and reachable over SSH. Not for a laptop you carry.
{ ... }:

{
  services.openssh.enable = true;

  power = {
    sleep = {
      computer = "never";
      harddisk = "never";
      display = 10;
    };
    restartAfterPowerFailure = true;
    restartAfterFreeze = true;
  };
}
