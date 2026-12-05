# IndoWoven SEO and image optimization report

This report records the earlier SEO and image baseline. For the current buyer-experience release, see the [growth handover](GROWTH_HANDOVER.md).

Working branch `seo/organic-and-image-optimization`. Baseline commit `7448985`.

## Images

All public imagery, including browser and manifest icons, fell from **58,529,090 to 4,903,330 bytes**, a **91.6% reduction**. The `public/images` tree fell from **58,331,627 to 4,705,867 bytes**. The wallet tree fell from **41,497,572 to 4,342,956 bytes**.

The [image audit](IMAGE_ASSET_AUDIT.md) records the format, dimensions, usage, migration and exact byte count of every source asset. Seventeen distinct product views remain across the five galleries. Fifteen product files land inside 100–300 KB. The two higher-detail interiors are about 316 KB and 331 KB. The 1,448 × 1,086 homepage hero is about 342 KB on disk. Founder portraits range from 5 KB to 31 KB. The hidden 7.3 MB WebP, unreferenced assets and exact duplicates were removed from the working tree. The existing Git pack measures about 51 MiB.

The catalogue, gallery and homepage wallet renders are identified as AI-generated design references. The About collection image is identified as a design reference with provenance still to check. The reusable encoder applies orientation, aspect-ratio-preserving bounds and colour-managed WebP compression. Image layouts reserve space, choose responsive sizes and lazy-load secondary imagery. Permanent redirects cover the previous logo, About hero and shared social-image URL.

## Site and conversion

- Retained the nine original page routes, including all five model URLs. Invalid model URLs return a 404.
- Added nine commercial and procurement pages and five buyer-resource pages. The route-driven sitemap contains 23 indexable pages. Four text downloads, the index of unreleased Insights and editorial drafts sit outside the sitemap.
- Added page-specific titles, descriptions, canonicals and social previews. The site exposes Organization, WebSite, breadcrumb and Product identity data. Product records use visible model identity data. Article schema is gated to published articles.
- Consolidated the broad India manufacturer and export cluster into the homepage. Wholesale, private label and custom development have distinct buyer briefs. Kept country and corporate-gifting pages in editorial draft.
- Added ten full Insights drafts, article template and publication controls. The [content inventory](CONTENT_INVENTORY.md) lists those drafts and the longer editorial backlog.
- Rebuilt the sourcing enquiry form with model and sample preselection, required-field feedback, accessible status, in-flight duplicate protection and a client honeypot. The existing EmailJS field names remain in use. Structured answers are also included in the message sent to the existing template.
- Prepared optional GA4 events for collection/model views, enquiry CTAs, form start, confirmed provider submission, email/phone/WhatsApp clicks, sample requests and buyer-resource downloads. The event payload omits form identities and free text. Catalogue downloads need an approved catalogue asset. A form submission remains a raw enquiry until someone qualifies it.

## Local verification

- The Next.js 15.5.29 production build, TypeScript, ESLint, shell syntax check and Git diff checks passed. The production dependency audit found zero vulnerabilities at verification time.
- Chromium loaded all 23 indexable routes at 1,440 px desktop and 390 px mobile widths. All 17 distinct thumbnails were activated by keyboard at both widths and displayed the corresponding view without changing the gallery box. The navigator and six representative pages were also checked at 320 px and 768 px widths.
- Checked unique metadata, self-canonicals, robots rules, structured data parsing, 404s, four downloadable resources, and 27 internal page and download destinations. No sitemap pages were orphaned. Googlebot HTML included the model heading and canonical. The preview build served noindex headers and meta, an empty sitemap and no analytics script.
- Ran axe WCAG A/AA rules across all 23 indexable routes. The final automated pass found zero violations. Visually reviewed desktop and mobile home, catalogue, About, a product, contact and a commercial page. Compared same-size crops for green, tan and navy renders to inspect grain, edge definition, stitching and colour.
- Chromium transferred 16,314 bytes for the 640 px homepage hero variant at the desktop test size and 23,182 bytes for the 750 px variant at the mobile test size. Observed homepage CLS was zero in both local runs. These are local lab observations. Production LCP, INP and CLS field data require a deployed release and measurement access.
- Tested RFQ required fields, D1–D5 preselection, D4 sample intent, EmailJS failure and retry, the legacy message payload, and one analytics conversion after a mocked successful provider response. Intercepted the EmailJS and GA4 requests in Chromium.

## Release status

| Area | Status |
| --- | --- |
| Images, local routes, SEO markup, internal links and resources | Implemented and verified against the local production build. |
| EmailJS and GA4 | Implemented and exercised with intercepted services. Live provider and account configuration await owner verification. |
| Next.js dependency audit | Updated within Next.js 15 from 15.3.8 to 15.5.29, including the lint configuration. Resolved the image stack and related runtime advisories with updated Sharp and PostCSS. |
| Insights and conditional pages | Drafted and awaiting editorial or business approval. |
| Factory, certifications, commercial promises and actual product photography | Evidence required in [business facts](BUSINESS_FACTS_REQUIRED.md). |
| Search Console, CrUX, live indexing and lead attribution | Require authenticated access and a deployed release. |
| Production release and hostname settings | Await release approval. The public HTTP apex currently has two 308 hops. Hosting owns the first redirect. |

## Release procedure

1. Review the branch and stakeholder approvals. Use Node 22 and run `npm ci`, `npm run lint`, `npx tsc --noEmit`, `npm audit --omit=dev` and `npm run build`.
2. Set the production EmailJS service ID, template ID and public key as `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` and `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`. Verify the domain and template settings in the account. Enable the provider’s applicable abuse controls. The site uses client-side validation and a honeypot. Provider controls govern direct service calls.
3. Use a protected review environment. Vercel Preview builds and other builds with `SITE_INDEXABLE=0` apply noindex and publish an empty sitemap. Use the same environment for build and start. Set production indexing separately.
4. Configure GA4 only once the owner approves its measurement and consent setup. Supply `NEXT_PUBLIC_GA4_MEASUREMENT_ID` to enable the integration. Disable enhanced measurement features that automatically attach form values, URL queries or referrers. Mark `submit_quote_form` as a raw-enquiry key event after testing in DebugView. Track qualified leads in the sales process.
5. With approval, deploy from the reviewed branch. Verify one canonical HTTPS host at the edge. If hosting supports it, route HTTP apex directly to HTTPS www. Confirm 200s, canonicals, sitemap, robots, gallery and legacy asset redirects. Test quote delivery under owner-approved conditions.
6. Export the pre-release Search Console and GA4 baselines where available. Verify the domain property, submit `https://www.indowoven.in/sitemap.xml`, inspect the homepage, product and new commercial URLs, and monitor indexed pages, non-branded clicks, enquiries and qualified leads separately.
7. Roll back through the hosting provider’s previous deployment if required. This release uses static assets and the existing EmailJS integration, with no database or storage migration. Verify the previous deployment’s form and image URLs after rollback.
