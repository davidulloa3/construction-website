# Ulloa Construction launch and rollback

**Status** — Preview only. No production release, backend change or live test submission is approved.

## Before approval

- [ ] Confirm the reviewed commit on `design/ulloa-remodel-story` matches the protected preview. Check signed-out access requires Vercel sign-in, robots disallows all, and the preview returns a noindex header. Keep deployment protection enabled.
- [ ] Reconfirm the previous good deployment immediately before release. The recorded baseline is `803f0b780425a3ee484be8dabf04fbdc31cc773c` on `main`, Vercel project `construction-website`, deployment `dpl_CuGYhQAnKHdGJPrNAaiBD9Cy3HB8`. Save the latest production deployment ID, domains and settings snapshot privately if they change.
- [ ] Verify [CSLB 1144906](https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/LicenseDetail.aspx?LicNum=1144906), B General Building, name, phone and status. Check address and service area against the [Google listing](https://www.google.com/maps/search/?api=1&query=Ulloa+Construction&query_place_id=ChIJ15muJMic4mYRDDLlNMup6qQ). Confirm the published mailbox receives inquiries.
- [ ] Match the six existing testimonials to original review links or approved customer records, including permission, initials and project types. Hold any unmatched quote before launch. Resolve the different Anaheim and Orange County Yelp URLs in the footer and contact page. No star totals or individual ratings should be published without evidence.
- [ ] Confirm the portfolio location and image rights for each photo. Keep the four-stage kitchen labeled as a visualization and the shelving on the ADU page labeled as a detail reference. Check dates and assumptions in older price, permit and ADU articles against current local guidance. Confirm any crew, scheduling and pricing promises before publication.
- [ ] Run a local build with production environment settings and run `node scripts/audit-pages.mjs > /tmp/ulloa-audit.json`. Compare the 168 sitemap URLs to the live set. Check that the bathroom keyword variant still canonicalizes to bathroom remodeling and that the separate campaign page stays noindex. Confirm the www redirect keeps the path and query. Check mobile navigation, keyboard focus, photos, reduced motion, form errors, call links and each service selection.
- [ ] Test the production-style build locally with analytics and form traffic intercepted. Check GA4 ID `G-4X4EL9NK05`, the existing verification meta tag and the Google Search Console property. Get explicit approval for any backend changes and separately for real submissions.
- [ ] Obtain explicit approval for the reviewed production commit, launch window and rollback authority.

## Estimate verification

The source for Ulloa’s backend accepts JSON at `POST /webhook/formspree`. It requires a name and at least one of phone or email. Service and message are also retained. A successful POST inserts a lead. The existing CORS list includes the two production hosts and localhost port 3000. The protected preview is outside this list. CORS governs browser access and does not authenticate callers.

1. Keep intercepted error, retry and success tests as the default. Do not submit personal details from a preview.
2. For a real preview test, first approve a separate staging Railway environment with an isolated data store and outbound communications, jobs and paid actions disabled. Use staging-only secrets and a preview-only endpoint. Allow only the exact approved HTTPS preview origin in staging. Do not allow all Vercel origins, copy production credentials or disable Vercel authentication. See [Vercel protection](https://vercel.com/docs/deployment-protection) and [browser CORS behavior](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS).
3. After separate test approval, verify preflight for the exact origin and rejection of an unrelated origin. Submit one labeled synthetic lead using controlled contact details. Verify one staging record and no production writes or messages. Remove the test record and temporary origin after review. Any production delivery test needs its own approval.

## Approved release only

- [ ] Build from the approved commit using production settings. A preview build embeds preview robots rules. Do not promote its static files to production.
- [ ] Check the www homepage, four services, representative city pages, campaign page, projects, contact, sitemap, robots and non-www 308. Check for unexpected noindex, authentication, missing assets or redirect loops.
- [ ] Verify GA4 Realtime and Search Console URL Inspection with authorized accounts. Monitor lead delivery from legitimate traffic, Vercel errors and Railway errors. Compare search impressions and clicks by query and landing page over the following weeks. Check field LCP, INP and CLS when enough traffic is available.

## Rollback

- [ ] Roll back for unexpected noindex or authentication, broken primary routes, failed lead delivery, wrong domain mapping or sustained error spikes. Pause releases and record symptoms, deployment IDs and time.
- [ ] With rollback authority, select the recorded previous good production deployment in the Ulloa Vercel project and use [Instant Rollback](https://vercel.com/docs/instant-rollback). Verify both domains point to the expected version. Do not reset shared Git history. A frontend rollback does not revert database or provider configuration.
- [ ] Repeat the release checks, confirm recovery, reconcile any affected leads without resending them, and document the incident. Prepare the code correction on a branch and obtain approval before resuming production releases.
