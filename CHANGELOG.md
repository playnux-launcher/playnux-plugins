# Changelog

## 0.1.1-alpha — Alpha

- Rebuild all official native plugins with `-trimpath` to match the Playnux
  0.2.1-alpha binary across separate CI checkout paths.
- Keep plugin IDs and their settings compatible with the previous alpha.

## 0.1.0-alpha — Alpha

Initial alpha packages. Each plugin's package version is maintained in the
root `plugin-versions.json`; the release contains one zip per plugin.

### steam — 0.1.0-alpha

- Added Steam library integration, sign-in support, artwork, and trailer data.
- Fixed trailer selection and metadata reporting for supported Steam titles.

### epic — 0.1.0-alpha

- Added Epic library import through Heroic and Legendary, with web sign-in.

### gog — 0.1.0-alpha

- Added GOG library import through Heroic, with web sign-in.

### xbox — 0.1.0-alpha

- Added Xbox library import from the Microsoft Store integration.

### emulation — 0.1.0-alpha

- Added emulator discovery, ROM scanning, and normalized custom emulator
  definitions.

### igdb — 0.1.0-alpha

- Added IGDB metadata lookup and safer ROM filename cleanup. A game name is
  replaced only when the cleaned title exactly matches the catalog result.

### steamgriddb — 0.1.0-alpha

- Added alternate covers, backgrounds, logos, and icons from SteamGridDB.

### protondb — 0.1.0-alpha

- Added ProtonDB compatibility reports, current Proton recommendations, and
  per-game Steam app ID linking.
- Retained the last successful report when ProtonDB is temporarily unavailable.

### anticheat — 0.1.0-alpha

- Added anti-cheat compatibility status for supported PC games.

The experimental Steam-like theme remains available for local builds and is
excluded from release packages.
