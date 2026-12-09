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

The production build also prerenders the public routes into route-specific HTML, including a real `404.html` and a noindex `/download/start` page. A post-build `react-dom/server` renderer was chosen over a router replacement or headless browser: it works with the existing React Router 7/Vite 6 setup and runs in Render's standard Node build environment without installing a browser. `npm run preview` maps direct app paths to their prerendered HTML so hydration can be checked locally. `npm run verify:prerender` checks headings, unique metadata, canonical and sitemap coverage, article JSON-LD, internal links, image dimensions, download links, the configured AdSense verification script, and the static `ads.txt` file.

Blog articles are loaded from `src/content/blog/*.md` at build time using Vite's raw glob import. Add articles there using the required frontmatter contract; article route metadata, JSON-LD, and sitemap entries are generated from those files. The index and home strip handle an empty articles folder. Article bylines use `site.authorName` in `src/config/site.ts`; set it to the verified site author before publishing articles. `npm run verify:prerender` also checks that the publisher-derived `ads.txt` is copied as a static root file and is excluded from prerender routes and the sitemap.

Run `npm run check:launch` before production release to print the required configuration checklist. It exits non-zero while `site.url`, `site.ownerName`, `site.supportEmail`, `site.authorName`, `site.legalReviewed`, `ads.publisherId`, or an EmailJS service ID, template ID or public key is missing or unset. The check is informational and is not part of the normal build.

## Contact Form (EmailJS)

The contact form currently has an EmailJS service ID, template ID and browser public key configured in `src/config/emailjs.ts`. Submitting it sends the visitor's name, email address, category, subject and message from the browser through EmailJS using the configured service and template. The destination recipient is set in the EmailJS account template and is not specified in this repository; confirm it there before relying on delivery to the owner's inbox.

In the EmailJS dashboard, verify that the configured template uses `from_name`, `reply_to`, `category`, `subject` and `message`, and that its recipient and reply-to behavior are correct. Restrict allowed origins in the EmailJS account settings to the site's production origin and any development origin you actually use. The browser public key is designed for client-side use; never put an EmailJS private key in this frontend. Review EmailJS privacy and retention settings.

## Visual assets

The homepage uses optimized WebP captures of genuine Sruti app screens in the Now Playing hero, Spotify import explanation, search, library, offline music and Create/playlist feature sections. The supplied Sruti logo is used in the header and footer. Screenshots are displayed as images inside responsive CSS device frames; no app UI is fabricated. Original refreshed screenshots remain unchanged in `/home/deva/Downloads/aset_pull/`.

The current premium display-font stack is prepared for Deltha, but no font file is included. Only add Deltha as a webfont after obtaining a commercial webfont license for the production website; place the licensed WOFF2 in `public/assets/fonts/` and configure its actual family and weight in `src/styles.css`.

## Configuration

- `src/config/site.ts`: site URL, owner name, owner contact email, optional owner region, author name, support email, legal-review status and social links. Owner and contact values should remain empty until confirmed.
- `src/config/emailjs.ts`: EmailJS service ID, template ID and browser public key used by the contact form.
- `src/config/release.ts`: verified current APK metadata, direct download URL and older official releases. Refresh these values from GitHub Releases when a new release is published.
- `src/config/ads.ts`: AdSense enabled state, publisher ID, `sidebar`/`inContent`/`footerTop` slot IDs, consent requirement, optional certified CMP URL, and the central route placement allow-list. The publisher verification script is emitted in prerendered page heads; actual display slots require configured slot IDs and consent.
- `src/data/changelog.ts`: release notes copied from the official GitHub release pages.
- `src/animations/`: lifecycle-scoped Anime.js hero choreography, directional scroll reveals, scroll-linked parallax, ambient orbital motion and click feedback. Offscreen loops pause automatically, and the motion scope responds to viewport and reduced-motion preferences.

Release source of truth: [official Sruti app releases](https://github.com/Darknight4433/Sruti_app/releases). The website uses the configured release URL directly and does not depend on the GitHub API at runtime. No owner identity, support email, region or advertising IDs have been invented. The Privacy Policy and Terms explain the website’s current hosting, configured contact-form behavior and consent handling, and conditionally describe ad technologies only if enabled. An owner-review notice remains visible until `site.legalReviewed` is set to `true` after review.

## Rewarded Ad Setup

Rewarded ads are disabled by default. To use the optional download-supported rewarded flow:

1. Use an Ad Manager account that is linked to the approved Google AdSense account.
2. Create a rewarded ad unit in Ad Manager configured as an **out-of-page rewarded** format.
3. Configure `ads.rewardedAds.enabled`, `ads.rewardedAds.adUnitPath` and (if needed) `ads.rewardedAds.loadTimeoutMs` in `src/config/ads.ts`.
4. Set `adUnitPath` to the exact Ad Manager inventory path assigned to the approved rewarded ad unit. Do not invent or reuse an unapproved ID.
5. Keep consent enabled and ensure a certified Consent Management Platform or the lightweight fallback is appropriate for the website's regions.

The download flow never waits indefinitely: unavailable or failed ads lead to `/download/start`, where the APK starts automatically after an 8-second countdown or can be started manually. Closing or dismissing the rewarded ad also uses the countdown fallback.

## Display Ad Placement

Display ad slots are disabled until `ads.enabled`, the publisher ID, the individual slot IDs and the existing consent gate are all configured. The central allow-list in `src/config/ads.ts` currently permits a maximum of three slots per page, and limits placements to `/features`, `/faq` and `/changelog`. Home, download and download-start, contact, privacy, terms and unknown routes are excluded. Sidebar inventory is requested only at desktop widths of at least 1100px and reserves a 300×600 layout; in-content inventory reserves about 250px; the footer-top strip reserves about 120px. Slots are labeled “Advertisement” and collapse when AdSense reports an unfilled slot. No ad placement is inside the footer or adjacent to an APK download control.

The supplied publisher ID is configured for AdSense site verification. With `ads.enabled=true`, the prerender step adds one asynchronous AdSense verification script to each generated page head so Google can verify the site. This script can load before the visitor makes a consent choice. Display ad requests remain gated by consent and do not render until approved slot IDs are configured; rewarded ads remain disabled until their Ad Manager unit is supplied and approved.

## Product feature claims

The website's feature descriptions are based on the official release notes recorded in `src/data/changelog.ts` and the owner-provided product brief. Product screenshots are authentic visuals, not evidence for additional feature claims:

- **Confirmed in supplied release notes:** v1.2.2 refines the Android 8.0+ adaptive launcher icon and in-app logo; Spotify playlist syncing and matching against JioSaavn and Jamendo (v1.2.1); downloaded MP3 sharing/export (v1.2.0); a downloaded-music folder with offline playback, dynamic artwork colors and local MP3 artwork (v1.1.0). The owner brief states the Android app is free, has no in-app ads and requires no subscription.
- **Source-dependent:** Spotify playlist metadata can be checked for possible track matches; this does not transfer Spotify audio, and not every track will match. Catalog results, playback and download permissions depend on each source. Sruti is not affiliated with Spotify.
- **Planned:** No roadmap or planned-feature list is present in this website repository, so no feature is labeled as planned.
- **Unverified / not advertised:** Background playback, lock-screen controls, Bluetooth or other output selection, lossless/high-resolution audio, unlimited downloads and universal catalog access are not established by the available app documentation. This absence of evidence does not establish that a capability is unavailable.

This website repository does not include the Android app source or a separate implementation report. Verify additional capabilities against the upstream app before advertising them. Review Jamendo's commercial-use and offline-distribution permissions before any monetized use of that integration; website advertising is disabled in `src/config/ads.ts`. See [the visual asset inventory](./docs/ASSET_INVENTORY.md) for screenshot mappings and optimized image details.

## Deployment

### Render static site

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Rewrite rules:** Render manages rewrite rules in the Static Site dashboard; it does not read `public/_redirects`. Add exact-route rewrites from each non-root app path to its prerendered `/<route>/index.html` (for example, `/features` → `/features/index.html` and `/download/start` → `/download/start/index.html`), then add `/blog/*` → `/404.html` before the catch-all, followed by `/*` → `/index.html` as the SPA fallback. Set each action to **Rewrite**. Render serves an existing resource before evaluating rewrite rules, so prerendered route files take precedence and unknown blog slugs receive the prerendered 404 page. Keep `public/_redirects` for static hosts that support that file.

The known application routes have prerendered `index.html` files under their route directories. Exact-route rules ensure direct loads such as `/features`, `/download`, and `/faq` serve their page HTML rather than the homepage; the fallback handles unknown client-side routes. Confirm the deployed routes load correctly after configuring these rules.

The production URL `https://sruti-music.onrender.com` is configured in `src/config/site.ts`. The build generates `dist/sitemap.xml` and adds its absolute URL to `dist/robots.txt` only when `site.url` is a valid HTTP(S) URL; otherwise it emits a warning and omits canonical URLs and sitemap entries. `/download/start` and the 404 page are excluded from the sitemap. Do not edit the generated sitemap by hand. Set the support contact in `src/config/site.ts` before launch.
