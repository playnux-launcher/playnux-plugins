# IGDB

Enrich game entries with descriptions, release dates, genres, companies,
ratings, and other metadata from IGDB.

## What it does

When metadata enrichment runs, IGDB can fill fields that are still empty in the
game record. Existing values are preserved according to the metadata policy.

## Setup

Create IGDB API credentials through Twitch, then enter the client ID and client
secret in Playnux's plugin settings. The secret is saved by Playnux and is not
shown again in the settings form.

## Images

IGDB can provide artwork URLs. Playnux downloads and stores selected artwork
locally; this plugin does not replace artwork already chosen by the user.
