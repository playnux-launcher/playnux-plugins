# Compatibility

Choose how a game starts: use its store's normal launch command or run a
Windows executable directly through an installed Proton or Wine version.

## What it does

Store mode leaves the game's normal Steam, Heroic, or other provider launch
flow in place. The Steam settings shortcut opens the game in Steam. Other
store clients keep their own compatibility settings. Direct mode lets you select a Windows executable and an
installed compatibility runner. This works with a locally accessible Windows
executable regardless of its source. The Launch page shows the resulting command.

## Requirements

Direct mode requires a compatible Windows executable and an installed Proton
or Wine runner. The plugin discovers Proton in the usual Steam and Heroic tool directories,
including their Flatpak layouts. Wine mode uses system Wine. The ProtonUp-Qt
shortcut opens the installed runner manager; refresh the runner list after
installing another version.
