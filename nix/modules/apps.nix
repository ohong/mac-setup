# Settings for individual apps. Never put licence keys or tokens here.
{ user, ... }:

{
  system.defaults.CustomUserPreferences = {
    "eu.exelban.Stats" = {
      CPU_state = true;
      CPU_widget = "mini";
      RAM_state = true;
      RAM_widget = "mini";
      Disk_state = true;
      Sensors_state = true;
      "sensor_Fastest fan" = true;
      sensor_F0Ac = true;
      sensor_F1Ac = true;
      GPU_state = false;
      Network_state = false;
      Battery_state = false;
      Bluetooth_state = false;
      Clock_state = false;
    };

    "com.steipete.codexbar" = {
      refreshFrequency = "fiveMinutes";
      costSummaryDisplayStyle = "both";
      sessionQuotaNotificationsEnabled = true;
      showOptionalCreditsAndExtraUsage = true;
      providerToggles = { claude = true; codex = true; gemini = true; antigravity = false; };
    };

    "pl.maketheweb.cleanshotx" = {
      afterScreenshotActions = [ 0 1 ];
      autoClosePopup = true;
      captureWithoutDesktopIcons = true;
      deletePopupAfterDragging = true;
      screenshotFormat = "jpg";
      exportPath = "/Users/${user}/Documents/Screenshots";
      analyticsAllowed = false;
    };

    "com.apple.ActivityMonitor" = {
      OpenMainWindow = true;
      SelectedTab = 1; # Memory
      ShowCategory = 100; # all processes
    };
  };
}
