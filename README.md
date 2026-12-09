# Sruti official website

A responsive product website for Sruti, an Android music player. The site is built with React, TypeScript, Vite, React Router, Lucide icons and Anime.js 4.

## Requirements

- Node.js 20 or newer
- npm

## Run locally

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

The static production output is written to `dist/`. Vercel and Cloudflare Pages can use `npm run build` and `dist` as the output directory. Configure SPA rewrites to serve `index.html` for application routes if the platform does not provide this automatically.

## Visual assets

The homepage uses optimized WebP captures of genuine Sruti app screens in the Now Playing hero, Spotify import explanation, search, library, offline music and Create/playlist feature sections. The supplied Sruti logo is used in the header and footer. Screenshots are displayed as images inside responsive CSS device frames; no app UI is fabricated. Original refreshed screenshots remain unchanged in `/home/deva/Downloads/aset_pull/`.

The current premium display-font stack is prepared for Deltha, but no font file is included. Only add Deltha as a webfont after obtaining a commercial webfont license for the production website; place the licensed WOFF2 in `public/assets/fonts/` and configure its actual family and weight in `src/styles.css`.

## Configuration

- `src/config/site.ts`: site URL, support email and social links.
- `src/config/release.ts`: verified current APK metadata, direct download URL and older official releases. Refresh these values from GitHub Releases when a new release is published.
- `src/config/ads.ts`: AdSense enabled state, publisher ID, per-slot IDs, consent requirement and optional certified CMP script URL. Ads and all third-party ad scripts remain disabled by default.
- `src/data/changelog.ts`: release notes copied from the official GitHub release pages.
- `src/animations/`: lifecycle-scoped Anime.js hero choreography, directional scroll reveals, scroll-linked parallax, ambient orbital motion and click feedback. Offscreen loops pause automatically, and the motion scope responds to viewport and reduced-motion preferences.

Release source of truth: [official Sruti app releases](https://github.com/Darknight4433/Sruti_app/releases). The website uses the configured release URL directly and does not depend on the GitHub API at runtime. No support email, site domain or advertising IDs have been invented. The Privacy Policy and Terms are drafts with owner-review notices; review and update them against actual deployment practices before launch.

## Rewarded Ad Setup

Rewarded ads are disabled by default. To use the optional download-supported rewarded flow:

1. Use an Ad Manager account that is linked to the approved Google AdSense account.
2. Create a rewarded ad unit in Ad Manager configured as an **out-of-page rewarded** format.
3. Configure `ads.rewardedAds.enabled`, `ads.rewardedAds.adUnitPath` and (if needed) `ads.rewardedAds.loadTimeoutMs` in `src/config/ads.ts`.
4. Set `adUnitPath` to the exact Ad Manager inventory path assigned to the approved rewarded ad unit. Do not invent or reuse an unapproved ID.
5. Keep consent enabled and ensure a certified Consent Management Platform or the lightweight fallback is appropriate for the website's regions.

The download flow never waits indefinitely: unavailable or failed ads lead to `/download/start`, where the APK starts automatically after an 8-second countdown or can be started manually. Closing or dismissing the rewarded ad also uses the countdown fallback.

## Product feature claims

The website's feature descriptions are based on the official release notes recorded in `src/data/changelog.ts` and the owner-provided product brief. Product screenshots are authentic visuals, not evidence for additional feature claims:

- **Confirmed in supplied release notes:** Spotify playlist syncing and matching against JioSaavn and Jamendo (v1.2.1); downloaded MP3 sharing/export (v1.2.0); a downloaded-music folder with offline playback, dynamic artwork colors and local MP3 artwork (v1.1.0). The owner brief states the Android app is free, has no in-app ads and requires no subscription.
- **Source-dependent:** Spotify playlist metadata can be checked for possible track matches; this does not transfer Spotify audio, and not every track will match. Catalog results, playback and download permissions depend on each source. Sruti is not affiliated with Spotify.
- **Planned:** No roadmap or planned-feature list is present in this website repository, so no feature is labeled as planned.
- **Unverified / not advertised:** Background playback, lock-screen controls, Bluetooth or other output selection, lossless/high-resolution audio, unlimited downloads and universal catalog access are not established by the available app documentation. This absence of evidence does not establish that a capability is unavailable.

This website repository does not include the Android app source or a separate implementation report. Verify additional capabilities against the upstream app before advertising them. Review Jamendo's commercial-use and offline-distribution permissions before any monetized use of that integration; website advertising is disabled in `src/config/ads.ts`. See [the visual asset inventory](./docs/ASSET_INVENTORY.md) for screenshot mappings and optimized image details.

## Deployment

Deploy `dist/` as a static SPA. Set the production site URL and support contact in `src/config/site.ts`, and set up SPA fallback rules for routes such as `/features` and `/privacy`. Add the production page URLs to `public/sitemap.xml` after the final domain is known.
