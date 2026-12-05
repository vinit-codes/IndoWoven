# Image asset audit

The baseline contains all 49 tracked image files at commit `7448985`, including the hidden WebP, browser and manifest icons, and the root-level JPEG. Sizes below are exact file bytes. The audit combined checked-in reference tracing, file signatures, decoded dimensions, SHA-256 and visual review.

| Scope | Files before → after | Bytes before | Bytes after | Reduction |
| --- | ---: | ---: | ---: | ---: |
| Wallet directory | 22 → 18 | 41,497,572 | 4,342,956 | 89.5% |
| `public/images` | 42 → 24 | 58,331,627 | 4,705,867 | 91.9% |
| All public images including icons | 48 → 30 | 58,529,090 | 4,903,330 | 91.6% |
| All tracked image files in the checkout | 49 → 30 | 58,547,397 | 4,903,330 | 91.6% |

## Findings

- `public/images/.webp` was a valid 5,044 × 6,725 WebP image weighing 7,304,386 bytes. Its filename had no stem. No route, style, catalogue entry or metadata used it, so it was removed from the working tree.
- Four SHA-256 groups were exact duplicates. `cover1.webp` duplicated the About hero. The root JPEG duplicated the current Ehtesham portrait. Two PNGs appeared in both D2 and D5. They are kept under D5 alone, with D5’s own interior view leading the gallery. D2 retains its two distinct interior views.
- Legacy colour variants, alternate portraits and unused group compositions were checked against the source and image contact sheet before removal. The Git object pack retains the original files.
- Retained wallet renders preserve their compositions and use up to 1,440 pixels on the long edge. The homepage hero retains all 1,448 × 1,086 source pixels. The About hero is 1,920 × 1,020. Four portraits match the 112 CSS pixel display at typical high-density resolutions.
- Catalogue and gallery assets are labelled as AI-generated design references. The older About group image has unverified provenance and is captioned as a design reference. Obtain model-matched sample photos before using imagery as evidence of manufacturing.
- Logo and platform icons keep transparency and platform-compatible formats. Renamed referenced assets use lowercase hyphenated filenames. Browser and manifest icons retain their existing URLs.
- The site uses Next.js responsive WebP delivery with reserved aspect-ratio containers. Only the lead images receive preload priority. Gallery thumbnail buttons have distinct accessible labels and selection state.

## Per-file inventory

| Original path | Source format and dimensions | Before bytes | Current path | Current format and dimensions | After bytes | Usage or removal reason |
| --- | --- | ---: | --- | --- | ---: | --- |
| `WhatsApp Image 2026-11-05 at 11.09.44.jpeg` | JPEG 263x354 | 18,307 | Removed | — | 0 | Repository-root duplicate of `ehetsam.jpeg`. No runtime reference. |
| `public/apple-touch-icon.png` | PNG 180x180 | 10,708 | `public/apple-touch-icon.png` | PNG 180x180 | 10,708 | Apple touch icon |
| `public/favicon-96x96.png` | PNG 96x96 | 4,423 | `public/favicon-96x96.png` | PNG 96x96 | 4,423 | PNG favicon |
| `public/favicon.ico` | ICO 48x48, ICO 32x32, ICO 16x16 | 15,086 | `public/favicon.ico` | ICO 48x48, ICO 32x32, ICO 16x16 | 15,086 | ICO favicon, three sizes |
| `public/favicon.svg` | SVG 500x500 | 79,398 | `public/favicon.svg` | SVG 500x500 | 79,398 | SVG favicon |
| `public/images/.webp` | WEBP 5044x6725 | 7,304,386 | Removed | — | 0 | Unreferenced, extension-only filename. Blue rectangular item with tan edges. Merchandise identity and provenance unverified. |
| `public/images/Arquam.jpg` | JPEG 827x1039 | 205,546 | `public/images/team/md-arquam-sayeed.webp` | WEBP 318x400 | 30,794 | About team portrait |
| `public/images/Shahid Nezam.jpg` | JPEG 540x1170 | 19,983 | `public/images/team/shahid-nezam.webp` | WEBP 203x440 | 5,048 | About team portrait |
| `public/images/Vineeth kundu.webp` | WEBP 3000x4000 | 2,230,940 | `public/images/team/vineeth-kundu.webp` | WEBP 315x420 | 26,136 | About team portrait |
| `public/images/bigbrown1.webp` | WEBP 3889x2392 | 498,888 | Removed | — | 0 | Unused legacy wallet view. No source, metadata or style reference. |
| `public/images/bigbrown2.webp` | WEBP 4395x2624 | 664,784 | Removed | — | 0 | Unused legacy wallet view. No source, metadata or style reference. |
| `public/images/blackbig1.webp` | WEBP 6000x3376 | 620,592 | Removed | — | 0 | Unused legacy wallet view. No source, metadata or style reference. |
| `public/images/blackbig2.webp` | WEBP 3614x2223 | 523,598 | Removed | — | 0 | Unused legacy wallet view. No source, metadata or style reference. |
| `public/images/blacksmall1.webp` | WEBP 3917x2152 | 380,104 | Removed | — | 0 | Unused legacy wallet view. No source, metadata or style reference. |
| `public/images/blacksmall2.webp` | WEBP 3465x2310 | 428,534 | Removed | — | 0 | Unused legacy wallet view. No source, metadata or style reference. |
| `public/images/cover.webp` | WEBP 4697x2496 | 707,398 | `public/images/wallet-collection-display.webp` | WEBP 1920x1020 | 230,242 | About hero |
| `public/images/cover1.webp` | WEBP 4697x2496 | 707,398 | Removed | — | 0 | Unused byte-identical copy of `cover.webp`. |
| `public/images/ehetsam.jpeg` | JPEG 263x354 | 18,307 | `public/images/team/md-ehtesham-hasan.webp` | WEBP 263x354 | 11,422 | About team portrait |
| `public/images/green1.webp` | WEBP 4300x2760 | 296,942 | Removed | — | 0 | Unused legacy wallet view. No source, metadata or style reference. |
| `public/images/green2.webp` | WEBP 3258x2072 | 404,828 | Removed | — | 0 | Unused legacy wallet view. No source, metadata or style reference. |
| `public/images/green3.webp` | WEBP 3323x2483 | 562,918 | Removed | — | 0 | Unused legacy wallet view. No source, metadata or style reference. |
| `public/images/logo1.png` | PNG 500x500 | 59,269 | `public/images/indowoven-logo.png` | PNG 500x500 | 59,269 | Navigation and Organization markup |
| `public/images/smallbrown1.webp` | WEBP 3253x2231 | 368,284 | Removed | — | 0 | Unused legacy wallet view. No source, metadata or style reference. |
| `public/images/smallbrown2.webp` | WEBP 4569x2516 | 598,678 | Removed | — | 0 | Unused legacy wallet view. No source, metadata or style reference. |
| `public/images/vinit.jpg` | JPEG 991x1250 | 232,678 | Removed | — | 0 | Unreferenced alternate portrait. The About page used `Vineeth kundu.webp`. |
| `public/images/wallets/classic-bifold/ChatGPT Image Sep 8, 2026, 12_36_46 PM.png` | PNG 1086x1448 | 1,288,946 | `public/images/wallets/classic-bifold/classic-bifold-green-interior.webp` | WEBP 1080x1440 | 167,842 | D3 gallery cover and catalogue |
| `public/images/wallets/classic-bifold/ChatGPT Image Sep 8, 2026, 12_37_11 PM.png` | PNG 1672x941 | 2,120,664 | `public/images/wallets/classic-bifold/classic-bifold-green-card-slot-detail.webp` | WEBP 1440x810 | 235,286 | D3 interior detail |
| `public/images/wallets/classic-bifold/ChatGPT Image Sep 8, 2026, 12_37_15 PM.png` | PNG 1448x1086 | 1,864,799 | `public/images/wallets/classic-bifold/classic-bifold-green-exterior.webp` | WEBP 1440x1080 | 216,192 | D3 exterior |
| `public/images/wallets/classic-bifold/ChatGPT Image Sep 8, 2026, 12_37_23 PM.png` | PNG 1024x1536 | 1,887,014 | `public/images/wallets/classic-bifold/classic-bifold-green-open-angle.webp` | WEBP 960x1440 | 141,342 | D3 open angle |
| `public/images/wallets/classic-bifold/ChatGPT Image Sep 8, 2026, 12_37_26 PM.png` | PNG 1024x1536 | 2,255,628 | `public/images/wallets/classic-bifold/classic-bifold-green-folded-angle.webp` | WEBP 960x1440 | 226,488 | D3 folded angle |
| `public/images/wallets/curved-slot-bifold/ChatGPT Image Sep 8, 2026, 12_00_35 PM.png` | PNG 1086x1448 | 1,639,275 | `public/images/wallets/curved-slot-bifold/curved-slot-bifold-tan-angled-interior.webp` | WEBP 1080x1440 | 236,944 | D2 gallery cover and catalogue |
| `public/images/wallets/curved-slot-bifold/ChatGPT Image Sep 8, 2026, 12_36_49 PM.png` | PNG 1086x1448 | 1,796,536 | Removed | — | 0 | Byte-identical to the D5 exterior. Retained under D5 only. |
| `public/images/wallets/curved-slot-bifold/ChatGPT Image Sep 8, 2026, 12_37_08 PM.png` | PNG 1086x1448 | 1,898,225 | Removed | — | 0 | Byte-identical to the D5 folded angle. Retained under D5 only. |
| `public/images/wallets/curved-slot-bifold/ChatGPT Image Sep 8, 2026, 12_37_34 PM.png` | PNG 1086x1448 | 2,075,093 | `public/images/wallets/curved-slot-bifold/curved-slot-bifold-tan-open-interior.webp` | WEBP 1080x1440 | 331,432 | D2 open interior |
| `public/images/wallets/group/ChatGPT Image Sep 8, 2026, 11_54_41 AM.png` | PNG 1448x1086 | 2,070,755 | Removed | — | 0 | Alternate group composition with no rendered consumer. |
| `public/images/wallets/group/ChatGPT Image Sep 8, 2026, 12_36_19 PM.png` | PNG 1086x1448 | 1,645,652 | Removed | — | 0 | Alternate group composition with no rendered consumer. |
| `public/images/wallets/group/ChatGPT Image Sep 8, 2026, 12_36_29 PM.png` | PNG 1448x1086 | 2,114,633 | `public/images/wallets/bifold-wallet-collection-overhead.webp` | WEBP 1448x1086 | 341,708 | Homepage hero and default social preview |
| `public/images/wallets/gusset-bifold/ChatGPT Image Sep 8, 2026, 12_36_49 PM.png` | PNG 1086x1448 | 1,796,536 | `public/images/wallets/gusset-bifold/gusset-bifold-tan-exterior.webp` | WEBP 1080x1440 | 258,146 | D5 exterior |
| `public/images/wallets/gusset-bifold/ChatGPT Image Sep 8, 2026, 12_36_51 PM.png` | PNG 1086x1448 | 1,949,915 | `public/images/wallets/gusset-bifold/gusset-bifold-tan-open-interior.webp` | WEBP 1080x1440 | 315,862 | D5 gallery cover and catalogue |
| `public/images/wallets/gusset-bifold/ChatGPT Image Sep 8, 2026, 12_37_08 PM.png` | PNG 1086x1448 | 1,898,225 | `public/images/wallets/gusset-bifold/gusset-bifold-tan-folded-angle.webp` | WEBP 1080x1440 | 264,278 | D5 folded angle |
| `public/images/wallets/slim-bifold/ChatGPT Image Sep 14, 2026, 07_33_40 PM.png` | PNG 1024x1536 | 2,068,549 | `public/images/wallets/slim-bifold/slim-bifold-tan-folded-angle.webp` | WEBP 960x1440 | 209,036 | D1 gallery cover and catalogue |
| `public/images/wallets/slim-bifold/ChatGPT Image Sep 8, 2026, 12_05_36 PM.png` | PNG 1086x1448 | 1,819,613 | `public/images/wallets/slim-bifold/slim-bifold-tan-interior.webp` | WEBP 1080x1440 | 226,282 | D1 open interior |
| `public/images/wallets/slim-bifold/ChatGPT Image Sep 8, 2026, 12_36_40 PM.png` | PNG 1086x1448 | 1,649,539 | `public/images/wallets/slim-bifold/slim-bifold-tan-exterior.webp` | WEBP 1080x1440 | 196,588 | D1 exterior |
| `public/images/wallets/structured-bifold/ChatGPT Image Sep 8, 2026, 12_36_44 PM.png` | PNG 1086x1448 | 1,922,126 | `public/images/wallets/structured-bifold/structured-bifold-navy-interior.webp` | WEBP 1080x1440 | 246,524 | D4 gallery cover and catalogue |
| `public/images/wallets/structured-bifold/ChatGPT Image Sep 8, 2026, 12_37_19 PM.png` | PNG 1086x1448 | 1,918,771 | `public/images/wallets/structured-bifold/structured-bifold-navy-folded-angle.webp` | WEBP 1080x1440 | 238,748 | D4 folded angle |
| `public/images/wallets/structured-bifold/ChatGPT Image Sep 8, 2026, 12_37_30 PM.png` | PNG 1086x1448 | 1,800,216 | `public/images/wallets/structured-bifold/structured-bifold-navy-exterior.webp` | WEBP 1080x1440 | 202,764 | D4 exterior |
| `public/images/wallets/structured-bifold/ChatGPT Image Sep 8, 2026, 12_37_38 PM.png` | PNG 1086x1448 | 2,016,862 | `public/images/wallets/structured-bifold/structured-bifold-navy-angled-interior.webp` | WEBP 1080x1440 | 287,494 | D4 angled interior |
| `public/web-app-manifest-192x192.png` | PNG 192x192 | 13,632 | `public/web-app-manifest-192x192.png` | PNG 192x192 | 13,632 | 192px web app manifest icon |
| `public/web-app-manifest-512x512.png` | PNG 512x512 | 74,216 | `public/web-app-manifest-512x512.png` | PNG 512x512 | 74,216 | 512px web app manifest icon |

## Reuse the encoder

Install ImageMagick with WebP support. Use a source file outside the public tree until its output, crop, colours and provenance are reviewed. The script refuses to overwrite an existing destination and converts using an sRGB ICC profile when the source embeds a profile.

```bash
scripts/optimize-image.sh "/path/to/original.png" public/images/wallets/model-view.webp 1440 95
```

Set `SRGB_ICC_PROFILE` to a local sRGB ICC profile when the macOS default profile is unavailable. Update the model entry and its view-specific alt text after conversion. Compare the rendered version on mobile and desktop and verify the resulting bytes.

## Visual redesign additions

The redesign added 38 files totaling 1,064,348 bytes. These assets had no source files in the original inventory. The `public/images` directory now holds 62 files and 5,770,215 bytes, down from 58,331,627 bytes. All 68 public image files including icons total 5,967,678 bytes, down from 58,529,090 bytes, a reduction of 89.8%. No byte-identical groups remain. [Visual asset provenance and usage](VISUAL_HANDOVER.md#asset-register)

| Added path | Format and dimensions | Before bytes | After bytes |
| --- | --- | ---: | ---: |
| `public/images/visual-guide/bifold-trifold-construction.svg` | SVG 640 × 400 | 0 | 2,199 |
| `public/images/visual-guide/branding-deboss.svg` | SVG 640 × 400 | 0 | 1,093 |
| `public/images/visual-guide/branding-emboss.svg` | SVG 640 × 400 | 0 | 1,079 |
| `public/images/visual-guide/branding-foil.svg` | SVG 640 × 400 | 0 | 1,002 |
| `public/images/visual-guide/d1-slim-bifold-interior.webp` | WEBP 720 × 540 | 0 | 54,216 |
| `public/images/visual-guide/d2-curved-slot-interior.webp` | WEBP 720 × 540 | 0 | 83,604 |
| `public/images/visual-guide/d3-classic-bifold-interior.webp` | WEBP 720 × 496 | 0 | 53,824 |
| `public/images/visual-guide/d4-structured-bifold-interior.webp` | WEBP 720 × 540 | 0 | 66,728 |
| `public/images/visual-guide/d5-gusset-bifold-interior.webp` | WEBP 720 × 540 | 0 | 83,604 |
| `public/images/visual-guide/grain-corrected.svg` | SVG 640 × 400 | 0 | 1,014 |
| `public/images/visual-guide/grain-full.svg` | SVG 640 × 400 | 0 | 1,026 |
| `public/images/visual-guide/grain-split.svg` | SVG 640 × 400 | 0 | 1,007 |
| `public/images/visual-guide/grain-top.svg` | SVG 640 × 400 | 0 | 1,065 |
| `public/images/visual-guide/green-slot-and-edge-detail.webp` | WEBP 720 × 441 | 0 | 63,880 |
| `public/images/visual-guide/leather-grain-layers.svg` | SVG 640 × 400 | 0 | 1,404 |
| `public/images/visual-guide/leather-shade-variation.svg` | SVG 640 × 400 | 0 | 1,425 |
| `public/images/visual-guide/leather-surface-finish.svg` | SVG 640 × 400 | 0 | 1,194 |
| `public/images/visual-guide/leather-tannage-and-finish.svg` | SVG 640 × 400 | 0 | 1,291 |
| `public/images/visual-guide/navy-slot-and-stitch-detail.webp` | WEBP 720 × 483 | 0 | 68,948 |
| `public/images/visual-guide/quality-inspection-preview.webp` | WEBP 408 × 530 | 0 | 27,496 |
| `public/images/visual-guide/rfq-template-preview.webp` | WEBP 408 × 530 | 0 | 27,632 |
| `public/images/visual-guide/sample-approval-preview.webp` | WEBP 408 × 530 | 0 | 28,248 |
| `public/images/visual-guide/supplier-evaluation-sequence.svg` | SVG 640 × 400 | 0 | 1,629 |
| `public/images/visual-guide/tan-stitch-and-grain-detail.webp` | WEBP 720 × 444 | 0 | 59,620 |
| `public/images/visual-guide/wallet-anatomy.svg` | SVG 640 × 400 | 0 | 1,823 |
| `public/images/visual-guide/wallet-inspection-points.svg` | SVG 640 × 400 | 0 | 2,184 |
| `public/images/visual-guide/wallet-layer-thickness.svg` | SVG 640 × 400 | 0 | 1,496 |
| `public/images/visual-guide/wallet-logo-placement.svg` | SVG 640 × 400 | 0 | 1,758 |
| `public/images/visual-guide/wallet-packaging-examples.svg` | SVG 640 × 400 | 0 | 1,197 |
| `public/images/visual-guide/wallet-specification-preview.webp` | WEBP 408 × 530 | 0 | 26,440 |
| `public/images/social/bifold-trifold-guide.jpg` | JPEG 1200 × 630 | 0 | 36,089 |
| `public/images/social/leather-grain-guide.jpg` | JPEG 1200 × 630 | 0 | 42,157 |
| `public/images/social/quality-inspection.jpg` | JPEG 1200 × 630 | 0 | 60,564 |
| `public/images/social/rfq-checklist.jpg` | JPEG 1200 × 630 | 0 | 58,400 |
| `public/images/social/sample-approval-guide.jpg` | JPEG 1200 × 630 | 0 | 45,485 |
| `public/images/social/sample-approval.jpg` | JPEG 1200 × 630 | 0 | 61,099 |
| `public/images/social/supplier-selection-guide.jpg` | JPEG 1200 × 630 | 0 | 34,853 |
| `public/images/social/wallet-specification.jpg` | JPEG 1200 × 630 | 0 | 56,575 |
