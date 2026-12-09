# Sruti Website Owner Checklist

## AdSense and Rewarded Ads

- [ ] Apply for a Google AdSense account and complete site, identity and policy review.
- [ ] Buy and configure the production custom domain.
- [x] Set the supplied Render site URL (`https://sruti-music.onrender.com`) in `src/config/site.ts`.
- [x] Configure the supplied AdSense publisher ID and a single verification script in each prerendered page head.
- [ ] Set the published support email in `src/config/site.ts`.
- [ ] Create approved AdSense display ad units and replace the placeholders in `src/config/ads.ts`.
- [ ] Configure only the approved slot IDs for `sidebar`, `inContent` and `footerTop`; leave any unused slot empty.
- [ ] Review `adPlacementAllowList` in `src/config/ads.ts` before changing route eligibility.
- [ ] Verify desktop sidebar placement at 1100px and wider, and verify that no sidebar ad is requested on smaller screens.
- [ ] Confirm in-content and footer-top ads stay below content and are labeled “Advertisement”.
- [ ] Confirm no display ads appear on home, download, download-start, contact, privacy, terms or 404 pages.
- [ ] Verify slot collapse when AdSense reports an unfilled ad and ensure no placement sits directly next to an APK download link.
- [x] Add the Google-authorized seller line derived from the configured publisher ID to `public/ads.txt`.
- [ ] Deploy and confirm `https://sruti-music.onrender.com/ads.txt` is reachable; then ask AdSense to recheck it.
- [ ] Create a rewarded ad unit in an Ad Manager account linked to AdSense.
- [ ] Configure the rewarded ad unit as an out-of-page rewarded format.
- [ ] Set `ads.rewardedAds.adUnitPath` to the real Ad Manager ad unit path.
- [ ] Confirm `ads.rewardedAds.loadTimeoutMs` is appropriate for the deployed inventory.
- [ ] Set `ads.rewardedAds.enabled` only after the rewarded inventory is approved and tested.
- [ ] Configure a certified CMP when required and set `ads.cmpScriptUrl`.
- [x] Keep `ads.enabled=true` for site verification; no display ads render until approved slot IDs are configured and consent is granted.
- [ ] Keep `ads.rewardedAds.enabled=false` until the rewarded inventory is approved and tested.

## Privacy and Legal

- [ ] Supply the real `site.ownerName` and `site.ownerContactEmail` values in `src/config/site.ts`.
- [ ] Supply `site.ownerRegion` only if verified and needed for the governing-law statement.
- [ ] Set `site.supportEmail` to the real monitored support address.
- [ ] Set `site.authorName` to the verified byline used for blog articles.
- [ ] Review the Privacy Policy and Terms against the deployed hosting, consent and advertising setup; do not describe unconfigured vendors or practices.
- [ ] Verify the Render log retention terms and applicable privacy rights/contact process.
- [ ] Review consent requirements and advertising personalization controls for the regions served.
- [ ] Set `site.legalReviewed = true` only after the owner has completed legal and factual review.
- [ ] Run `npm run check:launch` and resolve each missing production value it reports.
- [ ] Create the EmailJS contact template using `from_name`, `reply_to`, `category`, `subject` and `message`; configure its verified destination and reply-to behavior.
- [x] Configure the EmailJS service ID, template ID and browser public key in `src/config/emailjs.ts`.
- [ ] Verify the EmailJS template fields, recipient inbox, reply-to behavior and allowed origins in the EmailJS dashboard. Never add a private key to the website.
- [ ] Review EmailJS privacy and retention settings for contact form submissions.

## SEO and Launch

- [x] Generate and verify canonical URLs for the configured Render site URL.
- [x] Run `npm run verify:prerender` and confirm each generated route passes.
- [ ] Proofread and fact-check every blog article against the real Sruti app.
- [ ] Set `site.authorName` to the verified byline used for blog articles.
- [ ] Verify direct loads of `/features`, `/download`, `/faq` and `/download/start`.
- [ ] Submit the production sitemap to search engines.
- [ ] Test rewarded ads and the 8-second download fallback on desktop and mobile.
- [ ] Test ad blockers, rejected consent and GPT failures.

## Performance and Accessibility

- [x] Verify explicit image dimensions, lazy-loaded screenshots, and high-priority hero image.
- [x] Verify skip navigation, mobile menu Escape behavior, FAQ keyboard interaction, and rewarded-modal focus behavior.
- [x] Test consent gating and reserved ad dimensions with temporary fake configuration; remove fake values afterward.
- [ ] Run mobile Lighthouse on `/`, `/features`, `/download`, `/blog`, and one article in a Chrome-enabled environment; resolve any category score below 90.
