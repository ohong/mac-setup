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

    # Cmd-S shows or hides the sidebar, as it does in T3 Code.
    "com.anthropic.claudefordesktop".NSUserKeyEquivalents = {
      "Show Sidebar" = "@s";
      "Hide Sidebar" = "@s";
    };
    "com.openai.codex".NSUserKeyEquivalents = {
      "Toggle Sidebar" = "@s";
      "Toggle sidebar" = "@s";
    };

    # The rest of Rex's settings are in its init.lua, in the dotfiles repo.
    "com.superlogical.rex" = {
      "Workspace.lightThemeID" = "porcelain-morning";
      "Workspace.darkThemeID" = "merino-dark";
      "Workspace.interfaceStyle" = "blendTheme";
      "Workspace.activityGrouping" = "priority";
      "Workspace.inactivePaneFadeMode" = "both";
      "Workspace.sidebarShowsActivity" = false;
    };

    "io.tailscale.ipn.macsys".HideDockIcon = true;

    "pl.maketheweb.cleanshotx" = {
      afterScreenshotActions = [ 0 1 ];
      autoClosePopup = true;
      captureWithoutDesktopIcons = true;
      captureWindowShadow = true;
      transparentWindowBackground = true;
      windowBackgroundPadding = 0;
      deletePopupAfterDragging = true;
      popupSize = 2;
      popupAskForDestinationWhenSaving = false;
      confirmVideoDelete = false;
      snapInAnnotateCrop = true;
      playSounds = true;
      screenshotSound = 3;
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
