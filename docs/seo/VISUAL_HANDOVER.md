# IndoWoven visual experience handover

The rendered baseline had three immediate obstacles. The wallet collection sat below the first mobile screen. Comparison opened on a specification table without product views. The main navigation exposed four links and left key tools in the footer. The redesign makes the wallet, the decision and the next action visible before expanding the technical detail.

## Buyer experience

| Area | Changes |
| --- | --- |
| Navigation and homepage | Grouped menus for collections, manufacturing, materials and branding, and learning. Desktop panels include relevant artwork. Mobile uses expandable sections with keyboard close and restored trigger focus. The homepage shows the collection first on mobile and links to all five designs, buyer decisions and a visual manufacturing journey. |
| Catalogue and wallet details | Interior crops make the design distinction readable directly on each card. Shortlist and comparison controls stay with the image. Model pages retain the 17-view galleries, key facts, full specifications, buyer guidance, and direct quote and WhatsApp actions. |
| Comparison | Full-card 2–3 model selection and two-column mobile presentation. Selected designs show their interiors, card slots and loaded profiles. The detailed semantic table is available in a disclosure and present in the initial HTML. |
| Materials and customization | Illustrated grain layers, tannage, thickness, finish, shade, branding methods, logo positions and packaging. Buyers can carry a preference into the existing brief. Render crops and educational diagrams have identified provenance. |
| Manufacturing brief and quotation | Visual model, material and branding choices, concise amounts and destination entry, and a review with thumbnails and section edits. Advanced fields are in disclosures. Copy and print remain available. A reviewed brief only asks for name, email, optional company and a delivery country if the brief has none. |
| Editorial and buyer resources | Featured guide, illustrated topic cards, first-page worksheet previews, and a meaningful lead graphic and direct answer for each of the four published guides. Existing article text, worksheet URLs and print actions remain available. |
| Commercial routes | Visual production, sampling and inspection sequences precede the existing sourcing guidance. Private-label and wholesale pages show example design choices. Company and manufacturing claims still require approval and supporting evidence. |

The palette stays within IndoWoven’s greens, with warm off-white backgrounds and leather tones. Serif type carries titles. Understated borders provide structure across the galleries, steps and editorial sections. Bellroy’s product-led presentation, Apple’s aligned comparison, Leatherology’s focus on surface treatment and Packhelp’s decision grouping served as references. The implementation uses original layouts and artwork. [Bellroy](https://bellroy.com/) · [Apple comparison](https://www.apple.com/iphone/compare/) · [Leatherology](https://www.leatherology.com/) · [Packhelp](https://packhelp.com/)

## Implementation and SEO

- The reusable presentation lives in `components/editorial-visuals.tsx`, `components/wallet-cards.tsx`, `components/visual-options.tsx`, and `components/commercial-visuals.tsx`. `lib/visual-guide.ts` and `lib/wallet-visuals.ts` map captions, art and view-specific alternative text.
- `components/navbar.tsx` exposes the grouped navigation. `components/model-comparison.tsx`, `components/manufacturing-builder.tsx` and `components/contactForm.tsx` reuse the buyer state and original interaction events. Tannage and surface finish are appended to the reviewed brief as optional preferences. The original visual pass preserved the full formatted message through its then-current contact integration. See the release refinement below for the current handoff.
- All 30 indexable canonical paths and seven draft exclusions are preserved. The homepage title now describes the India-based manufacturing partnership. Technical material and model specifications remain in server-rendered disclosures. Product and article facts retain the existing data sources and structured data. Eight article and resource Open Graph cards are static JPEGs.
- Comparison and material selections, shortlist, existing safe analytics events, copy, print and mock EmailJS success and failure are checked against the production-configured build. The regular contact and model/sample paths remain available. There are no new npm dependencies or external image requests.

## Asset register

All new artwork serves from the repository. Existing photos and wallet renders remain available with their previous provenance. See [image optimization baseline](IMAGE_ASSET_AUDIT.md) for the original files, and [business evidence requirements](BUSINESS_FACTS_REQUIRED.md) for assets that still need verification.

| Asset path | Subject and use | Source and rights |
| --- | --- | --- |
| `public/images/visual-guide/d1-slim-bifold-interior.webp`, `d2-curved-slot-interior.webp`, `d3-classic-bifold-interior.webp`, `d4-structured-bifold-interior.webp`, `d5-gusset-bifold-interior.webp` | Interior crops for the homepage, catalogue, comparison, navigation, commercial pages and brief builder. | Derived from the existing repository’s optimized AI-generated design renders. Use as labelled design references. |
| `public/images/visual-guide/tan-stitch-and-grain-detail.webp`, `green-slot-and-edge-detail.webp`, `navy-slot-and-stitch-detail.webp` | Enlarged reference-render stitching, edge and grain detail for materials, homepage, customization and inspection. | Cropped from D1 tan interior, D3 green card-slot detail and D4 navy interior assets already in the repository. They illustrate design details. |
| `public/images/visual-guide/grain-{full,top,corrected,split}.svg`, `leather-grain-layers.svg`, `leather-shade-variation.svg`, `leather-surface-finish.svg`, `leather-tannage-and-finish.svg`, `wallet-layer-thickness.svg` | Grain, layer, finish, tannage, variation and fold illustrations for the material library, articles and builder. | Original schematic artwork for IndoWoven. Material terms follow the existing educational references. |
| `public/images/visual-guide/branding-{deboss,emboss,foil}.svg`, `wallet-logo-placement.svg`, `wallet-packaging-examples.svg` | Example branding profiles, logo locations and packaging choices. | Original teaching diagrams. Confirm each illustrated choice during quotation and sampling. |
| `public/images/visual-guide/bifold-trifold-construction.svg`, `wallet-anatomy.svg`, `wallet-inspection-points.svg`, `supplier-evaluation-sequence.svg` | Fold construction, anatomy, sample measurements and sourcing decisions. | Original conceptual diagrams for the homepage, commercial pages, articles and builder. |
| `public/images/visual-guide/{rfq-template,wallet-specification,sample-approval,quality-inspection}-preview.webp` | First-page thumbnails of the four downloadable resources for the library and editorial links. | Rasterized from the actual site worksheets in print view. |
| `public/images/social/{bifold-trifold-guide,leather-grain-guide,supplier-selection-guide,sample-approval-guide,rfq-checklist,wallet-specification,sample-approval,quality-inspection}.jpg` | Four article and four resource social previews. | Static 1,200 × 630 compositions of the original artwork and actual worksheet previews. |

Asset research included imagery for leather grain, patina, marking and edges. The release uses first-party repo assets and original diagrams. Verified physical wallet, swatch, leather marking, packaging and facility photographs still need to be supplied to strengthen trust and add authentic visual proof.

## Verification and release

QA files are in the sibling `Visual QA` folder. The `before/` and `after/` folders hold full-page captures at 1,440 and 390 CSS pixels for 18 routes and the open desktop and mobile navigation. The `screens/` folder holds the selected comparison, builder stages, completed brief, attached enquiry, and two A4 print samples. [Desktop before](<../../../Visual QA/before-desktop.jpg>) · [Desktop after](<../../../Visual QA/after-desktop.jpg>) · [Mobile before](<../../../Visual QA/before-mobile.jpg>) · [Mobile after](<../../../Visual QA/after-mobile.jpg>) · [Mobile buyer flow](<../../../Visual QA/flow-mobile.jpg>)

- The production build passed in an isolated copy of the working files. The checkout’s development server remained active. Lint, TypeScript, all seven buyer tests and the Git whitespace check passed.
- Chromium on desktop and mobile verified catalogue selection, two- and three-model comparison, shortlist, material and branding handoff, all five brief stages, section edits, copy, print and quotation. The mocked enquiry exercised failure and retry and confirmed that the complete brief reached the existing template payload. Checks also covered stale selections, unavailable storage, a custom-only brief, missing destination, and the ordinary sample form.
- All five product routes and all 17 gallery views decoded and worked with keyboard selection in both browser profiles. Image boxes retained their dimensions. Keyboard navigation checks covered menu opening, Escape, focus restoration and navigation. Thirteen representative routes passed the automated axe checks. Fifteen priority routes showed no horizontal overflow at 360, 390, 430, 768 and 1,440 CSS pixels.
- Local crawl checks passed for 30 public URLs, their unique metadata and canonicals, the sitemap, four editable downloads, eight social preview images and seven draft 404s. Detailed specifications remained readable with JavaScript disabled. A separate non-indexable build returned the expected indexing directives and empty sitemap and suppressed analytics.
- The homepage hero delivered a 750-pixel, 23,182-byte WebP at both the 1,440-pixel desktop test and the 390-pixel high-density mobile test. The local browser recorded zero layout shift on those loads. The build reported 102 kB of shared first-load JavaScript, 117 kB for the homepage and 124 kB for the builder. All public images total 5,967,678 bytes, including browser icons and the new artwork. [Per-file image audit](IMAGE_ASSET_AUDIT.md)

These results record the visual redesign baseline. See the release refinement below for current contact and production checks. The asset register lists the physical photography and company evidence still needed. The working changes remain uncommitted on `seo/organic-and-image-optimization`. No deployment or remote history changes were made.

## Final release refinement

The contact form now opens WhatsApp at the number shared with the footer contact details. It builds the message only after the buyer submits a valid form, keeps the original form available, and asks the buyer to press Send in WhatsApp. The full reviewed brief appears once, followed by the request for feasibility, sampling and pricing. For a click-to-chat URL over the app’s 4,000-character limit, the buyer can copy the complete enquiry or select its text manually, then open the conversation separately. The direct email link remains available. The form no longer needs EmailJS or provider credentials. [WhatsApp click-to-chat format](https://faq.whatsapp.com/5913398998672934/)

- `components/contactForm.tsx`, `lib/whatsapp-enquiry.ts`, `lib/site.ts` and `lib/analytics.ts` handle the form, message, single destination and opening event. `whatsapp_enquiry_opened` carries only the fixed enquiry source and sanitized page context. It does not record a send or delivery. The message URL is never rendered as an analytics-observable link.
- `lib/manufacturing-brief.ts`, `components/manufacturing-builder.tsx` and `components/buyer-actions.tsx` now reconcile branding in both the builder and the customization handoff. Choosing **Unbranded** clears mark-related method, placement and artwork values while preserving packaging and other preferences. Choosing a specific mark afterwards updates the requirement to **Brand mark requested**. Review, copy, print and WhatsApp use the same brief.
- `app/page.tsx`, `components/editorial-visuals.tsx` and `lib/visual-guide.ts` give the homepage two guide cards and an RFQ toolkit with access to both full libraries. The journey uses a labelled wallet render for the sample step and the annotated wallet drawing to introduce the brief. The material library retains schematic grain, tannage and thickness explanations and the existing labelled design-render crop. No verified swatch or patina sequence was available for this pass.
- `app/resources/page.tsx`, `app/resources/[slug]/page.tsx`, `app/insights/page.tsx` and `components/commercial-visuals.tsx` use the editorial covers for discovery and keep the first-page previews on worksheet pages. Covers and preview controls are excluded from the printable worksheets. All four editable files match the previous release byte for byte.
- `app/insights/[slug]/page.tsx` and `lib/insights.ts` suppress the four provisional 5 December 2026 publication dates. The public URLs returned 404 when checked. The owner should confirm each first publication date before adding it to the article and structured data. All four editorial routes remain available in the release candidate.

| Cover | Artwork and palette | Files |
| --- | --- | --- |
| Manufacturing RFQ template | Quotation clipboard in forest green on sand | `rfq-checklist-{portrait,landscape}.svg` |
| Technical specification worksheet | Annotated bifold with dimension marks on cognac | `wallet-specification-{portrait,landscape}.svg` |
| Sample approval checklist | Sample folder and approval mark on sage | `sample-approval-{portrait,landscape}.svg` |
| Quality inspection checklist | Stitching detail and inspection lens on deep forest green | `quality-inspection-{portrait,landscape}.svg` |

All covers are original artwork for IndoWoven in `public/images/resource-covers/`. The 440 × 540 portrait and 720 × 450 landscape versions total 11,646 bytes across eight SVGs. Four 1,200 × 630 JPEG social cards reuse the cover artwork. Existing worksheet previews remain separate. The checkout retains the updated founder portrait supplied before this refinement. Total public image storage is 7,238,048 bytes.

### Verification and open production checks

Focused desktop and mobile captures cover the buyer journey, editorial section, all four resource covers, a worksheet, materials, the branding stage, the reviewed brief and the contact form. [Desktop before](<../../../Visual QA/Release Refinement/before-desktop.jpg>) · [Desktop after](<../../../Visual QA/Release Refinement/after-desktop.jpg>) · [Mobile before](<../../../Visual QA/Release Refinement/before-mobile.jpg>) · [Mobile after](<../../../Visual QA/Release Refinement/after-mobile.jpg>) · [Print review](<../../../Visual QA/Release Refinement/print-qa.jpg>)

- Lint, TypeScript, all ten buyer tests and the Git whitespace check passed. Both the production-configured build and the noindex preview build completed. Preview HTML and headers showed noindex, the sitemap was empty, and the Google tag was absent.
- Thirty canonical URLs matched the previous release. All seven article drafts returned 404 locally. Four resource downloads, eight Open Graph JPEGs and eight cover SVGs resolved. The printable and editable worksheets retained version 1.1.
- Chromium checked desktop and emulated Android and iOS handoffs with outbound WhatsApp and Google Analytics intercepted. The tests verified form validation, preserved input, shared number, optional and unknown fields, special characters, multiline text, multiple shortlisted models, the complete attachment, popup blocking, long-message copy, and manual copying when clipboard permission was denied. The browser logged one privacy-safe opening event per successful handoff and one page view per navigation in the six-page buyer flow.
- Ten priority routes had no horizontal overflow at 360, 390 and 1,440 CSS pixels. Six routes passed automated axe checks. Visual review covered the desktop and mobile captures, eight cover variants and the four social cards. The long reviewed brief and sample approval worksheet each printed in two readable white A4 pages. The brief retained the final note and showed the unbranded state with its packaging preference.
- The owner still needs to confirm the monitored WhatsApp account and check the installed Android, iOS and desktop apps plus WhatsApp Web. No live enquiry was sent. Confirm consent and GA4 property settings before enabling analytics, including disabling automatic history page views, form interactions and outbound URL measurement. Check the event in DebugView as a handoff. [GA4 enhanced measurement](https://support.google.com/analytics/answer/9216061)
- Verified photographs of physical wallet samples, swatches, patina, branding, packaging and manufacturing remain outstanding. Production indexing will be verified after an authorized release.

## Website-wide illustration polish

Four original SVGs give the homepage journey a shared 640 × 400 frame, warm beige background and cognac and sage accents. The original annotated wallet remains at Step 3. The decision grid adds a side-by-side bifold and trifold while retaining its leather, branding, worksheet, inspection and buyer-guide artwork. A separate workmanship illustration shows stitch spacing, an edge cross-section and logo position as three labelled details. The quality-control row gives these diagrams full card width on phones. Its existing measurement and packaging art remains in place.

| Original IndoWoven SVG | Subject and use |
| --- | --- |
| `journey-design-options.svg` | Two wallet silhouettes with distinct pockets for the homepage and manufacturing guidance |
| `journey-leather-and-branding.svg` | Layered swatches and an illustrative brand mark for the homepage |
| `journey-quote-and-sample.svg` | A quotation sheet and sample wallet for the homepage |
| `journey-production-reference.svg` | A measured wallet reference and approval mark for the homepage, sampling and quality control |
| `compare-wallet-constructions.svg` | Side-by-side bifold and trifold for homepage decision cards |
| `wallet-workmanship-checks.svg` | Stitch spacing, edge finish and logo alignment for quality control, sampling, customization and the sample-approval article |

These six educational illustrations total 7,614 bytes in `public/images/visual-guide/`. The material library retains its labelled design-render crop for surface and stitching education. A file hash comparison verified that every existing public asset, including the approved product imagery and resource covers, was preserved byte for byte.

The visual review covered 20 routes on desktop and mobile. Browser checks passed at 360, 390, 768 and 1,440 pixels, including artwork dimensions and linked destinations. All 30 sitemap routes and canonical URLs resolved. The manufacturing brief opened an intercepted WhatsApp handoff with both selected models on desktop and mobile. Production build, lint, TypeScript and all ten buyer tests passed. The retained Step 3 artwork has small internal annotations at its mobile thumbnail size.

[Desktop before](<../../../Visual QA/Consistency Polish/before-desktop.jpg>) · [Desktop after](<../../../Visual QA/Consistency Polish/after-desktop.jpg>) · [Mobile before](<../../../Visual QA/Consistency Polish/before-mobile.jpg>) · [Mobile after](<../../../Visual QA/Consistency Polish/after-mobile.jpg>)
