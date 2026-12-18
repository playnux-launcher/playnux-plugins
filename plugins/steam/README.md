# Steam

Bring your local Steam library into Playnux and launch games through the Steam
client.

## What it does

The plugin finds Steam installations and installed games, synchronizes owned
games when account details are configured, and asks Steam to perform its normal
launch flow. An optional Steam Web API key can provide additional account data.

## Requirements

Steam must be installed locally for discovery and client-managed launches. To
synchronize account ownership, configure the Steam ID shown in your Steam
account details. The Web API key is optional.

## Privacy

The plugin reads local Steam library metadata and sends account lookups to
Steam's public services when synchronization is requested. Playnux keeps saved
credentials in its credential storage.
