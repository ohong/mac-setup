# macOS settings, captured from my main MacBook. Every option:
# https://nix-darwin.github.io/nix-darwin/manual/
{ user, ... }:

{
  system.defaults = {
    NSGlobalDomain = {
      # Fast key repeat after a short pause.
      KeyRepeat = 2;
      InitialKeyRepeat = 15;
      NSAutomaticCapitalizationEnabled = true;
      NSAutomaticPeriodSubstitutionEnabled = true;

      # Light by day, dark by night.
      AppleInterfaceStyleSwitchesAutomatically = true;

      AppleEnableSwipeNavigateWithScrolls = false;
      "com.apple.swipescrolldirection" = true; # natural scrolling
      "com.apple.trackpad.scaling" = 3.0;
      "com.apple.trackpad.forceClick" = true;

      # Folders spring open when you hold a dragged file over them.
      "com.apple.springing.enabled" = true;
      "com.apple.springing.delay" = 0.5;

      "com.apple.sound.beep.volume" = 0.74;
    };

    ".GlobalPreferences"."com.apple.mouse.scaling" = 1.5;

    trackpad = {
      Clicking = true; # tap to click
      TrackpadRightClick = true;
      TrackpadThreeFingerDrag = false;
    };

    dock = {
      autohide = true;
      autohide-delay = 0.0;
      orientation = "left";
      tilesize = 36;
      magnification = true;
      largesize = 56;
      showAppExposeGestureEnabled = true;

      # No pinned apps, only the Downloads folder.
      persistent-apps = [ ];
      persistent-others = [ "/Users/${user}/Downloads" ];

      # Hot corners, held with Cmd (see CustomUserPreferences below).
      wvous-tl-corner = 13; # Lock Screen
      wvous-bl-corner = 2; # Mission Control
      wvous-tr-corner = 4; # Desktop
      wvous-br-corner = 1; # nothing
    };

    finder = {
      ShowPathbar = true;
      FXPreferredViewStyle = "icnv"; # icons
      FXRemoveOldTrashItems = true; # empty items from the Bin after 30 days
      ShowExternalHardDrivesOnDesktop = true;
      ShowHardDrivesOnDesktop = false;
      ShowRemovableMediaOnDesktop = true;
    };

    menuExtraClock = {
      ShowAMPM = true;
      ShowDayOfWeek = true;
      ShowDate = 0; # when space allows
    };

    controlcenter.BatteryShowPercentage = true;

    # The Globe key does nothing.
    hitoolbox.AppleFnUsageType = "Do Nothing";

    screencapture.location = "/Users/${user}/Downloads";

    WindowManager = {
      EnableTiledWindowMargins = false;
      StandardHideDesktopIcons = true;
      HideDesktop = true;
      AppWindowGroupingBehavior = true;
    };

    # Settings nix-darwin has no named option for.
    CustomUserPreferences = {
      NSGlobalDomain = {
        "com.apple.scrollwheel.scaling" = 0.75;
        NavPanelFileListModeForOpenMode = 2; # list view in Open and Save windows
        NSGlassTintAmount = 0.5; # how tinted Liquid Glass looks

        # British English with US date and number formats.
        AppleLanguages = [ "en-GB" ];
        AppleLocale = "en_GB@rg=uszzzz";
        NSPreferredSpellServerLanguage = "en_GB";
        NSSpellCheckerAutomaticallyIdentifiesLanguages = false;
      };
      "com.apple.dock" = {
        "wvous-tl-modifier" = 1048576; # Cmd
        "wvous-bl-modifier" = 1048576;
        "wvous-tr-modifier" = 1048576;
      };
      "com.apple.finder".FXPreferredGroupBy = "Date Added";
      "com.apple.screencapture" = {
        showsClicks = true;
        # macOS 27 can keep screenshots and recordings in different folders.
        location-screenshot = "~/Downloads";
        location-screenrecording = "~/Downloads";
      };
      "com.apple.controlcenter" = {
        AutoHideMenuBarOption = 2;
        "NSStatusItem VisibleCC Bluetooth" = true;
        "NSStatusItem VisibleCC FocusModes" = true;
      };
      "com.apple.TextInputMenu".visible = false; # no input menu in the menu bar

      # Siri off, dictation on, no personalised ads.
      "com.apple.assistant.support" = {
        "Assistant Enabled" = false;
        "Dictation Enabled" = true;
      };
      "com.apple.HIToolbox".AppleDictationAutoEnable = 1;
      "com.apple.AdLib".allowApplePersonalizedAdvertising = false;

      # Turns off the Spotlight, input source and built-in screenshot
      # shortcuts, because Raycast and CleanShot X use those keys.
      "com.apple.symbolichotkeys".AppleSymbolicHotKeys =
        builtins.fromJSON (builtins.readFile ./keyboard-shortcuts.json);
    };
  };

  networking.applicationFirewall.enable = true;
}
