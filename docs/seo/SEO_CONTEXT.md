# IndoWoven SEO context

The December 5, 2026 research dossier informed the work. The pasted implementation brief and the direct image-optimization request define scope. The production site and checkout were inspected independently before edits.

## Positioning

IndoWoven handles B2B private-label, custom and bulk leather wallet enquiries from India. Brands, importers, retailers and distributors need model specifications, an approved sample, a comparable quote and an inspection plan. The site provides a product catalogue and sourcing enquiry flow. Use manufacturing and export supply partner wording while the exact production relationship is being confirmed.

The dossier found commercial search intent around manufacturer and supplier language, private label, custom development, OEM, wholesale, bifold construction, sampling, MOQ, packaging and QC. It observed competitors offering deeper catalogues, buyer FAQs, region-specific information and verifiable operational details. IndoWoven can help buyers by publishing useful specifications, approval templates and precise project questions. Search volume, CPC, difficulty, conversion rates and ranking forecasts require authenticated sources.

## Baseline

The repository used Next.js 15 App Router, TypeScript, Tailwind, five local model records and a browser EmailJS form. File-based and public robots definitions competed in source. The public sitemap listed the main pages without the five individual wallets. The catalogue and each D1–D5 page responded successfully on production. A December 5 production HTML snapshot showed a shared title and description across the nine existing routes, two H1s per page and missing canonical tags. Production robots.txt responded with the correct sitemap link.

The canonical public hostname is `https://www.indowoven.in`. HTTP www and HTTPS apex returned a 308 to it. HTTP apex first redirects to HTTPS apex. Hosting settings govern that extra hop.

Source image audit and exact byte totals are in [Image asset audit](IMAGE_ASSET_AUDIT.md). Many image filenames indicated generated design renders. A photo of the actual sample, with model, lot and date, gives stronger evidence than a rendering.

## Architecture decisions

- The homepage owns the broad manufacturer, export and India supply intent. Preserve `/products/d1` through `/products/d5` and distinguish the three commercial paths by buyer starting point.
- A small server-rendered content map supports procurement pages, the five model pages, download templates and future Insights. The sitemap derives routes from those content sources.
- India, UAE, UK and USA are target markets. Geographic pages require evidence-backed local procurement differences. Handle them as editorial drafts until that evidence is available.
- Preview indexing is disabled with page directives and response headers for an explicit preview build. Public production canonicals use a single configured origin.
- Commercial terms are confirmed by project. Review the claims and evidence table before adding specific promises, credentials or market history.

References: [Next.js responsive images](https://nextjs.org/docs/app/api-reference/components/image), [Google canonicalization](https://developers.google.com/search/docs/crawling-indexing/canonicalization), [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [Google product markup guidance](https://developers.google.com/search/docs/appearance/structured-data/product).
