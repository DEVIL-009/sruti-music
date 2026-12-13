---
title: "How to Import a Spotify Playlist into Sruti"
slug: import-spotify-playlist-into-sruti
description: "Understand Spotify playlist importing in Sruti, source-dependent matching against JioSaavn and Jamendo, and the limits of unavailable tracks."
category: Playlists
published: 2026-12-09
updated: 2026-12-13
related: [how-offline-music-works-on-android, organize-large-local-music-library]
---

Importing a Spotify playlist into Sruti starts with track information rather than a copy of the songs. A Spotify playlist link provides metadata such as titles and artist names that can be checked against supported music sources. Sruti then shows matches or unresolved results. It does not transfer Spotify audio, it is not affiliated with or endorsed by Spotify, and not every track can be matched.

That distinction is important. A playlist in a streaming service is not the same as a folder of audio files on your device. Adding an imported playlist to Sruti does not unlock or create a separate copy of the Spotify catalog. Playback and offline availability remain subject to the source where a match is found and that source's permissions.

## What v1.2.1 added

The verified v1.2.1 release notes describe automatic and on-demand playlist synchronization. Imported Spotify playlists can be checked for possible matches, including against JioSaavn and Jamendo catalogs. Newly detected tracks can be identified during periodic automatic checks, and the playlist screen can also provide an on-demand sync action.

The v1.2.1 notes also say that matching can retry tracks that could not be resolved earlier. This does not guarantee that every retry succeeds. A catalog may change, an exact title may not be available, or the track details may be too ambiguous to produce a reliable match.

## Before you start

Have the link for a supported Spotify playlist available. Public and private playlists may be represented differently on Spotify, and access to private playlist details may be limited outside Spotify. Confirm that you can open the playlist in the normal Spotify app or website before copying it into another app.

Keep these practical expectations:

- Sruti imports track information, not Spotify's audio.
- Matching depends on the title and artist details supplied by the playlist.
- JioSaavn and Jamendo are examples of supported sources mentioned in release notes, not a guarantee that every source returns a result.
- Availability can change and source terms apply.
- Unmatched tracks remain unresolved and may need a manual review.

For practical troubleshooting, see [Why Some Spotify Tracks Don't Match in Sruti (and What to Do)](/blog/why-some-spotify-tracks-dont-match-in-sruti).

Do not paste credentials or private account data into Sruti. A playlist link is all that should be needed for a supported public playlist workflow. If the app ever asks for account details that seem unrelated to a playlist link or normal local-library permissions, review the request before continuing.

## Prepare the Android device

For a smooth import, make sure:

- The device is running Android 8.0 or newer for the current Sruti release.
- Local network and source access are available while matching takes place.
- You have free storage for any tracks that a supported source permits Sruti to store.
- You have permission to use and store material under the source's terms and applicable local law.

Sruti can also use music from your Android device. Importing a playlist should not be treated as a way to duplicate every track you already own. A local MP3 in your library and a matched remote track are separate sources, even if their metadata is identical.

## Use a supported playlist link

Open the playlist in your Spotify app or browser and copy the share link. In Sruti, use the playlist import area or control shown in the installed version. Release notes confirm that playlist information can be imported, but the exact label and screen layout may vary across app versions.

After the link is submitted, Sruti can read the track details and check possible matches. A result may fall into one of three broad situations:

1. A track is matched successfully.
2. A track is not matched.
3. A match is uncertain or unavailable.

A matched track does not necessarily mean an offline copy was created. It means Sruti found a supported result based on the available source. Whether it can be downloaded or played depends on source permissions and the app's playback support.

## Review matches carefully

Track matching is not a perfect human identification process. Problems often come from common names, duplicate releases, remixes, live editions or title differences. For example, an imported title may refer to a radio edit while the source has an album or extended version. Unicode and non-Latin script title matching also may behave differently across releases.

When reviewing results:

- Check both artist and title, not only the track name.
- Watch for songs with the same title by different artists.
- Recheck releases or editions that return an uncertain match.
- Avoid assuming that a visually similar name proves the same recording.
- Leave unresolved tracks unresolved if you are not sure.

Sruti's v1.2.1 improvements include retrying previously unresolved tracks and matching newly detected tracks. You do not need to assume that every result is permanent. Catalog availability can change, and a later sync may return a different status.

## Automatic and on-demand sync

The release notes describe automatic checks at 10-minute intervals for imported Spotify playlists. That means supported automatic synchronization can periodically look for newly detected tracks or retry unresolved matches. Your device may need to remain able to reach supported sources for sync work to complete.

For a direct check, use the on-demand sync action on the playlist screen if it is available in your release. An on-demand sync is useful after a playlist has changed or if you expect a newly added match to be available. It does not convert a track that has no permission to be downloaded.

Sync behavior should be considered source-dependent. If a source is unavailable or blocks access, the import process may retain unresolved entries until a later check. No app can guarantee that every external catalog entry will remain available.

## Add matched music to playlists

When a track is resolved, the app may let you add it to a playlist or liked collection. The confirmed app features include playlists and liked songs. Playlist controls may differ slightly between releases, but the main idea is to keep matched tracks or local tracks organized around your listening.

Before building a large playlist, test a small set. A six-track playlist can reveal whether:

- The imported source is returning the intended recording.
- The track details are accurate.
- Download availability is permitted.
- The result appears in your expected library or playlist area.

If a track is already in a playlist, v1.2.0 also includes a fix that avoids adding duplicate songs to the selected playlist. This helps keep a manual or imported playlist from accumulating repeated entries.

Spotify imports can be useful when their limits are clear. They help organize track information and check for supported matches, but they do not transfer audio or promise a complete playlist. Start with the import, review the results, and use [offline playback guidance](/blog/how-offline-music-works-on-android) when deciding which matched tracks can stay on the device.
