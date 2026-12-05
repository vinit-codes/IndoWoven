# IndoWoven organic growth and buyer experience handover

## Executive summary

Emerging brands can compare D1–D5, shortlist designs, learn which leather and sample decisions to make, then build a structured manufacturing brief. The brief is free to view, copy and print. A buyer who chooses to request a quote can attach the complete brief to the WhatsApp enquiry form. The release uses the existing Next.js application, optimized images and contact integration.

The existing `seo/organic-and-image-optimization` feature branch contained the in-progress foundation and was used for this work. The branch remains available for owner review. This handover reflects the local release candidate and the [earlier report](FINAL_REPORT.md) preserves the previous foundation baseline.

## Routes and implementation

| Route | Buyer value | Important files |
| --- | --- | --- |
| `/products`, `/products/d1`–`/products/d5` | Existing catalogue and model URLs with shortlisting, positioning, and a brief handoff | `lib/wallets.ts`, `components/buyer-actions.tsx`, `components/collection-shortlist.tsx`, existing gallery |
| `/products/compare` | Server-rendered D1–D5 reference matrix, filter to 2–3 designs, select from shortlist or send models to the brief | `app/products/compare/page.tsx`, `components/model-comparison.tsx` |
| `/materials`, `/sampling` | Grain, hide layer, finish, tannage, flexibility and sample approval decisions, with a material setting | `app/materials/page.tsx`, `lib/material-library.ts`, `lib/commercial-pages.ts` |
| `/tools/wallet-spec-builder` | Five stages, optional unknowns, validation, reviewed document, copy and print | `components/manufacturing-builder.tsx`, `lib/manufacturing-brief.ts`, `components/print-action.tsx`, `app/globals.css` |
| `/contact`, `/contact?from=brief` | Original contact flow and separate explicit handoff of a full reviewed brief | `app/contact/page.tsx`, `components/contactForm.tsx` |
| `/resources`, four existing resource routes and downloads | Four versioned, ungated editable text and print templates with instructions, decision fields and manufacturer confirmations | `lib/buyer-resources.ts`, `app/resources/[slug]/page.tsx`, existing download handler |
| `/insights` and four guides | Crawlable topic hub, tables, accessible figures, citations and contextual actions | `lib/insights.ts`, existing Insights routes |
| Home and existing commercial pages | Entry points to catalogue, comparison, materials, buyer tools and quote | `app/page.tsx`, `app/[slug]/page.tsx`, `components/footer.tsx` |
| `/sitemap.xml`, analytics | One public route inventory for sitemap and queryless event locations | `lib/public-routes.ts`, `app/sitemap.ts`, `lib/analytics.ts`, `components/site-analytics.tsx` |

Existing D1–D5 URLs, resource URLs, four `.txt` download routes, model-linked quote/sample intents and image variants were retained. The two new utility URLs own distinct intents. The comparison uses the existing model specification values and marks missing fields for confirmation. The product sheets and galleries identify design references. The verified product fields are optional and can be updated in `lib/wallets.ts` once evidence is available.

## State, export and enquiry

```mermaid
flowchart LR
    Guide[Guide or commercial page] --> Models[Catalogue and comparison]
    Models --> Shortlist[Shortlist by model ID]
    Materials[Material library] --> Brief[Manufacturing brief]
    Shortlist --> Brief
    Brief --> Export[Copy or print]
    Brief --> Contact[Existing enquiry form]
```

The React buyer-state provider wraps the existing layout. Local storage contains only deduplicated model IDs in `indowoven-shortlist-v1`. Session storage contains only the material enum in `indowoven-material-v1`. Comparison, edited manufacturing requirements and the reviewed enquiry snapshot stay in memory. They survive same-tab navigation. A reload clears private text and snapshots, and the builder explains this before entry. If storage is blocked, interaction still works in memory. Stale IDs and material values are discarded.

```mermaid
sequenceDiagram
    actor Buyer
    participant Builder
    participant Contact
    participant WhatsApp
    Buyer->>Builder: Select models and enter preferences
    Builder-->>Buyer: Review, copy or print
    Buyer->>Builder: Request a manufacturing quote
    Builder->>Contact: Attach reviewed text in this tab
    Buyer->>Contact: Add contact details and submit
    Contact->>WhatsApp: Open click-to-chat with the complete enquiry when it fits
    Contact-->>Buyer: Offer copy and a separate chat for long enquiries
    Buyer->>WhatsApp: Review and explicitly send
```

The browser generates a sectioned buyer-prepared document with a date, format version and explicit requirement, preference, recommendation and confirmation labels. The browser print stylesheet handles pagination. Choose **Print / Save as PDF** in the browser and turn off browser-added headers if a clean export is needed. Successful clipboard action is measured separately from invoking the print dialog, which may be cancelled.

Contact details and the reviewed brief stay in the original tab when the chat opens. The app uses a 4,000-character ceiling on the encoded click-to-chat URL. Longer messages can be copied in full and pasted into a separate conversation. A missing in-memory attachment offers the builder or ordinary enquiry. [WhatsApp click-to-chat format](https://faq.whatsapp.com/5913398998672934/)

## Content and discovery

The [keyword mapping](KEYWORD_MAPPING.md) distinguishes the catalogue, comparison, material library, editorial articles and free tools. The [content inventory](CONTENT_INVENTORY.md) lists the four release-ready articles, seven retained drafts and 11 actionable editorial briefs. Three priority articles reuse existing slugs. The sample approval article explains the workflow, while the resource route supplies a printable worksheet. Country and gifting ideas remain editorial work pending evidence.

Thirty routes are eligible for indexing in the production-configured build. Comparison choices and brief state produce no public pages or personal URL parameters. The canonical comparison stays `/products/compare`. Draft article routes return 404 and downloads use `X-Robots-Tag: noindex`. Existing preview controls apply noindex to review builds. Public metadata and Organization, WebSite, Product identity, BreadcrumbList and BlogPosting data remain grounded in visible content.

The [distribution playbook](DISTRIBUTION_PLAYBOOK.md) includes founder posts, LinkedIn and Instagram carousel outlines, video scripts, demonstration ideas, calls to action and sales uses for all four guides. It also lists earned-link and channel opportunities.

## Measurement

| Event | Trigger and allowed context |
| --- | --- |
| `page_view` | Initial public route and each distinct client-side path. Queryless location, origin-only external referrer or previous recognized internal page, and approved landing source/medium values. |
| `view_collection`, `view_product` | Recognized catalogue and individual model routes. Product code where relevant. |
| `insight_to_buyer_tool` | A guide link into catalogue, material, resources or the brief builder. Destination type only. |
| `design_compare_started` | Selection first reaches two models. Selected model count. |
| `model_shortlisted`, `model_removed_from_shortlist` | Add, remove, or clear. Known code or removed count. |
| `material_selected` | A new material preference or help choice. Fixed enum only. |
| `rfq_builder_started`, `rfq_builder_completed` | First input or progression, then first successful review of a meaningful draft in the builder. Model count. |
| `rfq_brief_exported` | Clipboard write or print dialogue invocation. Method only. |
| `resource_downloaded` | Click to a known editable resource or its print action. Fixed slug and method. |
| `quote_from_rfq` | Buyer chooses to attach a reviewed brief to the existing form. Model count. |
| `start_quote_form`, `whatsapp_enquiry_opened` | First form edit and opening the WhatsApp tab. The handoff sends the fixed source `contact` or `brief` along with the sanitized page context. It measures a chat opening. |
| `click_request_quote`, `request_sample`, `click_email`, `click_phone`, `click_whatsapp` | Existing CTA intents. Contact and free text are excluded. |

`whatsapp_enquiry_opened` replaces the former EmailJS success event. Report it as a handoff. `resource_downloaded` replaces `download_buyer_resource`. Update saved reporting as applicable. Configure GA4 only when the owner approves the existing site’s analytics and consent setup. Disable automatic page views from browser history and sensitive enhanced-measurement events to use the explicit page-view instrumentation. Optional analytics is off without a valid measurement ID, and previews omit it. [GA4 manual page views](https://developers.google.com/analytics/devguides/collection/ga4/views)

### 30, 60 and 90 days

- Days 1–30. Verify indexing, canonical selection and landing attribution. Record baseline non-branded impressions and clicks, country splits, article-to-product clicks, comparison and shortlist usage, brief starts and completions, downloads, provider-confirmed enquiries and sample requests. Publish approved distribution content.
- Days 31–60. Compare landing pages by search intent and follow-on action. Investigate drop-offs from compare to brief and from brief to quotation. Review real buyer questions and add verified material or model evidence.
- Days 61–90. Expand content where there is relevant demand or enquiry quality. Track the path from provider-confirmed enquiry to qualified conversation, sample and actual order in the sales process. Use buyer feedback and adequate sample sizes to evaluate whether first-order planning is justified.

## Verification and performance

- The production build, ESLint, TypeScript and seven `npm run test:buyer` checks passed. The runtime dependency audit reported zero vulnerabilities. The existing dependency set was reused.
- Crawled all 30 production-configured sitemap routes. Verified one main heading, unique titles and descriptions, self-canonicals, parseable structured data, working internal destinations and all four versioned downloads. A draft article, invalid model, missing resource and deferred country route returned 404. The initial comparison table and educational content were present in server HTML.
- Completed the article-to-enquiry journey in Chromium at 1,440 px desktop and 390 px mobile. Checked material and shortlist carryover, multiple and unknown quantities, invalid input, a custom-only design, stale and duplicate IDs, clear/remove actions, unavailable storage, navigation at 320 px, refresh behavior and a missing brief attachment. The original growth pass verified the previous handoff with mocked responses. See the visual handover for current WhatsApp verification.
- Verified one page view per route during each six-view journey, the sanitized external referrer, allowlisted campaign context, funnel events and the previous enquiry tracking. Network calls were intercepted during the original growth pass. A local preview build showed noindex metadata and headers, an empty sitemap and no analytics script.
- Ran axe WCAG A and AA checks on eight representative routes. Reviewed desktop and mobile captures of home, catalogue, comparison, materials, all five builder stages, the sample approval resource, the hub and a guide. Reviewed two-page A4 browser exports of a completed brief and the sample approval sheet. The export retained the long note, section labels, version and supplier confirmations.
- Verified all 17 gallery views by keyboard on desktop and mobile, including WebP decode and stable image boxes. The public image inventory still totals 4,903,330 bytes across 30 files. On the local production build, Next.js reported about 103 kB of shared first-load JavaScript and about 116 kB on the brief route. These are build observations. Field performance and conversion attribution require production data.
- Two worker builds emitted partial route manifests despite compiling the page bundles. The application build completed repeatedly with the separate Webpack build worker disabled in `next.config.ts`. This changes build execution, with the same framework and app runtime. [Next.js build worker documentation](https://nextjs.org/docs/app/guides/memory-usage)

## Owner verification and release

Review the [business-facts register](BUSINESS_FACTS_REQUIRED.md) before changing physical-product claims, availability or international proof. Canada and Sweden history stays internal pending documentation and permission. Review the four guide texts and their publication dates before production rollout.

1. Run `npm run test:buyer`, `npm run lint`, `npx tsc --noEmit`, `npm audit --omit=dev` and `npm run build` on Node 22.
2. Release to a protected or noindex preview with the production provider credentials omitted. Check draft 404s, direct access to all tools and crawlable content on public pages.
3. Confirm the shared WhatsApp number is monitored and open a test handoff on native Android, iOS and desktop plus WhatsApp Web. Arrange an authorized live send separately.
4. Confirm consent and GA4 property settings, including suppression of browser-history page views, form interactions and outbound clicks. Use DebugView to check single page views, attribution and the WhatsApp opening event. [GA4 enhanced measurement](https://support.google.com/analytics/answer/9216061)
5. With owner approval, deploy through the established hosting process. Verify sitemap, robots, Search Console and sample/quote forms. Compare user feedback and business outcomes against the baseline. Restore the previous deployment through the hosting provider if a release rollback is needed.
