# Sruti Website Owner Checklist

## AdSense and Rewarded Ads

- [ ] Apply for a Google AdSense account and complete site, identity and policy review.
- [ ] Buy and configure the production custom domain.
- [x] Set the supplied Render site URL (`https://sruti-music.onrender.com`) in `src/config/site.ts`.
- [ ] Set the published support email in `src/config/site.ts`.
- [ ] Create approved AdSense display ad units and replace the placeholders in `src/config/ads.ts`.
- [ ] Configure only the approved slot IDs for `sidebar`, `inContent` and `footerTop`; leave any unused slot empty.
- [ ] Review `adPlacementAllowList` in `src/config/ads.ts` before changing route eligibility.
- [ ] Verify desktop sidebar placement at 1100px and wider, and verify that no sidebar ad is requested on smaller screens.
- [ ] Confirm in-content and footer-top ads stay below content and are labeled “Advertisement”.
- [ ] Confirm no display ads appear on home, download, download-start, contact, privacy, terms or 404 pages.
- [ ] Verify slot collapse when AdSense reports an unfilled ad and ensure no placement sits directly next to an APK download link.
- [ ] Add the exact AdSense-authorized seller line to `public/ads.txt`.
- [ ] Create a rewarded ad unit in an Ad Manager account linked to AdSense.
- [ ] Configure the rewarded ad unit as an out-of-page rewarded format.
- [ ] Set `ads.rewardedAds.adUnitPath` to the real Ad Manager ad unit path.
- [ ] Confirm `ads.rewardedAds.loadTimeoutMs` is appropriate for the deployed inventory.
- [ ] Set `ads.rewardedAds.enabled` only after the rewarded inventory is approved and tested.
- [ ] Configure a certified CMP when required and set `ads.cmpScriptUrl`.
- [ ] Keep `ads.enabled=false` and `ads.rewardedAds.enabled=false` until production approval is complete.

## Privacy and Legal

- [ ] Obtain legal review of the Privacy Policy and Terms.
- [ ] Document the exact hosting, analytics and advertising vendors used in production.
- [ ] Publish the real privacy and consent contact methods.
- [ ] Review consent requirements for all target regions.
- [ ] Verify ad personalization opt-out and consent-change instructions.

## SEO and Launch

- [x] Generate and verify canonical URLs for the configured Render site URL.
- [x] Run `npm run verify:prerender` and confirm each generated route passes.
- [ ] Verify direct loads of `/features`, `/download`, `/faq` and `/download/start`.
- [ ] Submit the production sitemap to search engines.
- [ ] Test rewarded ads and the 8-second download fallback on desktop and mobile.
- [ ] Test ad blockers, rejected consent and GPT failures.
