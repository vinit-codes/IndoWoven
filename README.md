# IndoWoven

Next.js App Router site for private-label, custom and wholesale leather wallet enquiries from India.

## Run locally

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run lint`, `npx tsc --noEmit`, `npm run test:buyer` and `npm run build` before release. Run `npm start` to serve the production build locally.

## Environment

The enquiry form uses the WhatsApp destination in `lib/site.ts`. It opens a draft for the buyer to review and send. Buyers can copy longer enquiries before opening the chat, or use the direct email link. The enquiry flow requires no provider credentials.

Set `NEXT_PUBLIC_GA4_MEASUREMENT_ID` only after completing the analytics setup in the [growth release handover](docs/seo/GROWTH_HANDOVER.md). Vercel Preview builds apply noindex automatically. Set `SITE_INDEXABLE=0` before building and starting other preview environments.

## Content and imagery

The model data and gallery alt text are in `lib/wallets.ts`. The review-gated Insights articles live in `lib/insights.ts`. Run the reusable encoder documented in the [image audit](docs/seo/IMAGE_ASSET_AUDIT.md) to add a WebP source file. Verify model and photo provenance before presenting images as actual samples.

The [growth handover](docs/seo/GROWTH_HANDOVER.md) covers comparison, brief storage, print templates and WhatsApp handoff.
