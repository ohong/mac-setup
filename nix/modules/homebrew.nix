# Command-line tools that come from Homebrew. Apps are not here: the app
# checklist (`npx ohong/mac-setup`) installs those from catalog.json.
{ ... }:

{
  homebrew = {
    enable = true;

    onActivation = {
      autoUpdate = false;
      upgrade = false;
      # Leave alone anything not listed here. Never use "zap": it deletes app data.
      cleanup = "none";
    };

    brews = [
      "gh"
      "mole"
      "pgvector"
      "postgresql@18"
      "postgrest"
    ];
  };
}
