---
title: "Why Some Spotify Tracks Don't Match in Sruti (and What to Do)"
slug: why-some-spotify-tracks-dont-match-in-sruti
description: "Spotify playlist import in Sruti can leave tracks unmatched. Learn why catalogs differ and what to try, from retrying matches to checking your own files."
category: Playlists
published: 2026-12-13
updated: 2026-12-13
related: [import-spotify-playlist-into-sruti, organize-large-local-music-library, how-offline-music-works-on-android]
---

An imported Spotify playlist can contain tracks Sruti cannot match. That is expected sometimes: a playlist may describe songs that are not available in the sources Sruti checks, or the details may point to a different version. It does not mean you did anything wrong, and it does not mean the song has disappeared from everywhere. Here are some likely reasons and practical things to try.

## What "not matched" actually means

Sruti reads track details from the Spotify playlist, such as a title and artist, then looks for a possible match in supported sources including JioSaavn and Jamendo. If it cannot find a confident match in those sources, the track stays unresolved rather than being presented as a confirmed result.

That status is about the sources being checked, not every music service, store, recording or file in the world. The song may still exist somewhere else, or you may already have it as a file on your device. A playlist import brings in information about tracks; it does not bring Spotify audio into Sruti. Sruti is not affiliated with Spotify, and not every playlist track can be matched.

## Common reasons a track doesn't match

These are possible explanations, not a diagnosis of any particular track. The app's release notes do not identify a specific reason for an unresolved result.

- **The song is not in the supported catalogs.** JioSaavn and Jamendo do not carry every song. Catalog coverage can also differ by country or region, and licensing can affect what a source makes available. If a source does not list a recording for your region, Sruti may have nothing suitable to match there.
- **A different version is available.** The playlist may refer to a remaster, live performance, remix, radio edit, instrumental, or a particular deluxe-edition track. A source may list the standard album version instead. Similar titles do not necessarily identify the same recording, so an uncertain result should not be treated as an exact match.
- **The spelling or formatting differs.** Punctuation, accents, extra spaces, alternate transliterations, and featured-artist formatting can vary between listings. One source might include a guest artist in the title while another lists that performer separately. Small differences can make two descriptions harder to compare.
- **The title uses a non-Latin or mixed script.** A title that combines scripts, uses a transliteration, or includes Unicode characters may be represented differently across catalogs. The v1.2.0 release notes say Sruti improved matching for Unicode and non-Latin titles. That improvement can help, but it does not guarantee every title will match.
- **It is a new or obscure release.** A recent release may not yet be listed in a supported source. Older, regional, independent, or otherwise less widely listed recordings may also be absent. Availability can vary between sources and can change over time.
- **A source may be temporarily unavailable.** A network issue or a temporary source problem could affect a check. If the track remains unresolved, that alone does not tell you whether the cause was temporary or whether the source has no suitable listing.

Without checking the source listings and exact recording, there is no reliable way to know which possibility applies. Treat these as things to investigate, not as a promise that a retry will resolve the track.

## What you can try, in order

1. **Wait, then retry unresolved tracks.** The v1.2.1 release notes confirm that Sruti can retry tracks that could not be resolved previously. A later check is worth trying because source availability can change, though a retry may leave the result unresolved.
2. **Use on-demand sync if the playlist changed.** After retrying, synchronize the playlist on demand if it has new or edited tracks. Version 1.2.1 added on-demand playlist sync as well as automatic checks. Sync checks playlist information and possible matches; it cannot make a missing catalog entry appear.
3. **Review the title, artist, and version.** Compare the imported details with the recording you intended: check accents, punctuation, featured artists, and whether it is a live, remixed, remastered, or edited version. If you recognize a likely mismatch, keep that uncertainty in mind rather than assuming a similar listing is the same track.
4. **Use a file you own, if you have one.** You can add compatible music files to your Android device, where Sruti can browse music in the device library. This is separate from matching the Spotify playlist. Only use files you have the right to store and play.
5. **Search Sruti for another version.** A different edition or spelling may be available through a supported source. Search can help you check what is listed, but finding a similar title is not proof that it is the same recording. Source availability and playback still apply.
6. **Leave some tracks unresolved.** If the supported sources do not offer a suitable match, it is reasonable to move on. Keep the tracks you can confirm in the listening queue or organize the unresolved entries separately for later review.

## Things that will not work and are not worth trying

There is no way to force a match for a track that the supported sources do not have. Repeating the same sync cannot create a catalog listing or change a source's permissions. Sruti also does not transfer Spotify audio, so importing a playlist is not a way to copy songs from a Spotify account.

Avoid unofficial downloads or tools that claim to get around a catalog or permission limit. Obtaining copyrighted music without permission is not something this site recommends. Whether a track can be played or downloaded depends on the source's terms and permissions, as well as applicable local law.

## Keeping an imported playlist tidy

When checking a playlist, focus on confirming the recording rather than making every row look resolved. The v1.2.0 release notes say Sruti prevents adding duplicate songs to a playlist. That can help avoid repeated entries when you add tracks, but it does not turn an unresolved track into a match.

If you retry or synchronize after changing a playlist, review the results again and keep only the tracks you can identify. If you also add music files from your device, you can organize those tracks in a separate playlist from imported matches. Sruti supports device music, playlists, liked songs, and a downloaded-music folder; where a track appears depends on how it was added and the app version.

Unmatched tracks are a normal limit of checking playlist details against available catalogs. Retry later, review likely title or version differences, and use your own compatible files when appropriate. For the import steps and sync behavior, see [How to Import a Spotify Playlist into Sruti](/blog/import-spotify-playlist-into-sruti). You can find the current official app release on the [download page](/download).
