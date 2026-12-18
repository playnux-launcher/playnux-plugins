# GOG

Connect and manage GOG games through Heroic and the supported web sign-in flow.

## What it does

The plugin imports locally installed GOG games, synchronizes the account
library when connected, and provides the launch command for each game.

## Requirements

Heroic is used for local installation discovery and launching. Online library
synchronization requires connecting a GOG account.

## Privacy

Playnux stores account credentials in its credential storage. Local discovery
reads Heroic's game manifests; it does not upload installed game files.
