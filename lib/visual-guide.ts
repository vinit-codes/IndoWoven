const art = "/images/visual-guide/";

export const visualGuide = {
  designOptions: {
    src: art + "journey-design-options.svg",
    alt: "Illustration of a compact bifold with open card slots beside a taller wallet with a window pocket",
  },
  leatherAndBranding: {
    src: art + "journey-leather-and-branding.svg",
    alt: "Illustrated cognac and sage swatches showing different surfaces and an example brand impression",
  },
  quoteAndSample: {
    src: art + "journey-quote-and-sample.svg",
    alt: "Illustrated quotation sheet alongside a wallet sample and a check mark",
  },
  productionReference: {
    src: art + "journey-production-reference.svg",
    alt: "Illustrated reference wallet with measurement marks, inspection points and an approval check",
  },
  compareConstructions: {
    src: art + "compare-wallet-constructions.svg",
    alt: "Illustrated two-panel bifold beside a three-panel trifold with different slot layouts and a window pocket",
  },
  workmanshipChecks: {
    src: art + "wallet-workmanship-checks.svg",
    alt: "Three inspection details showing evenly spaced stitches, a cross-section of the finished edge and a brand impression aligned to guide marks",
  },
  folds: {
    src: art + "bifold-trifold-construction.svg",
    alt: "Bifold with two panels and one fold beside a trifold with three panels and two folds",
  },
  anatomy: {
    src: art + "wallet-anatomy.svg",
    alt: "Illustrated open bifold with card slots, centre fold, cash pocket and edge seam labelled",
  },
  layers: {
    src: art + "leather-grain-layers.svg",
    alt: "Leather cross-section separating the original grain surface, outer layer and inner layers",
  },
  thickness: {
    src: art + "wallet-layer-thickness.svg",
    alt: "Outer leather, pockets and lining stacked around the wallet fold",
  },
  variation: {
    src: art + "leather-shade-variation.svg",
    alt: "Lighter, reference and deeper shade examples for a comparison range",
  },
  finish: {
    src: art + "leather-surface-finish.svg",
    alt: "Illustration of a lower-sheen finish and a higher-sheen finish",
  },
  tanning: {
    src: art + "leather-tannage-and-finish.svg",
    alt: "Two illustrative swatches prompt buyers to check actual finish and flexibility for either tannage",
  },
  deboss: {
    src: art + "branding-deboss.svg",
    alt: "The brand initials are recessed, with a low point in the surface profile",
  },
  emboss: {
    src: art + "branding-emboss.svg",
    alt: "The brand initials are raised, with a high point in the surface profile",
  },
  foil: {
    src: art + "branding-foil.svg",
    alt: "A metallic foil transfer sits over the marked area of a dark surface",
  },
  placement: {
    src: art + "wallet-logo-placement.svg",
    alt: "Three example logo positions: exterior corner, exterior centre, and interior panel",
  },
  packaging: {
    src: art + "wallet-packaging-examples.svg",
    alt: "Illustrated rigid wallet box next to a paper sleeve",
  },
  inspection: {
    src: art + "wallet-inspection-points.svg",
    alt: "Illustrated wallet inspection points for dimensions, slot fit, seams and logo position",
  },
  supplier: {
    src: art + "supplier-evaluation-sequence.svg",
    alt: "Supplier review goes from specification to comparable quote to sample",
  },
  brownDetail: {
    src: art + "tan-stitch-and-grain-detail.webp",
    alt: "Tan leather surface and stitch detail cropped from a wallet design render",
  },
  greenDetail: {
    src: art + "green-slot-and-edge-detail.webp",
    alt: "Green card-slot fold and edge detail cropped from a wallet design render",
  },
  navyDetail: {
    src: art + "navy-slot-and-stitch-detail.webp",
    alt: "Navy card panel and stitch lines cropped from a wallet design render",
  },
} as const;

export const brandingMethods = [
  {
    label: "Blind deboss",
    visual: visualGuide.deboss,
    description:
      "A recessed impression. Approve depth and legibility on the intended leather.",
  },
  {
    label: "Emboss",
    visual: visualGuide.emboss,
    description: "A raised mark. Confirm the panel can support the relief.",
  },
  {
    label: "Foil stamping",
    visual: visualGuide.foil,
    description:
      "A transfer adds colour or sheen. Check adhesion and legibility on a sample.",
  },
] as const;

export const logoPositions = [
  "Exterior corner",
  "Exterior centre",
  "Interior panel",
] as const;

export type GuideImage = { src: string; alt: string };

const resourceCoverDescriptions = {
  "rfq-checklist": "Illustrated quotation clipboard on warm sand",
  "wallet-specification": "Illustrated wallet and measurement marks on cognac",
  "sample-approval": "Illustrated wallet sample and approval mark on sage",
  "quality-inspection": "Illustrated inspection lens and stitching on forest green",
} as const;

export function resourceCover(
  slug: keyof typeof resourceCoverDescriptions,
  layout: "landscape" | "portrait" = "landscape",
): GuideImage {
  return {
    src: `/images/resource-covers/${slug}-${layout}.svg`,
    alt: resourceCoverDescriptions[slug],
  };
}

export const resourcePreviews = {
  "rfq-checklist": {
    src: art + "rfq-template-preview.webp",
    alt: "First page of the IndoWoven RFQ template with sourcing and quote fields",
  },
  "wallet-specification": {
    src: art + "wallet-specification-preview.webp",
    alt: "First page of the technical specification worksheet with measurement and construction fields",
  },
  "sample-approval": {
    src: art + "sample-approval-preview.webp",
    alt: "First page of the sample approval checklist with spaces for fit, finish and evidence",
  },
  "quality-inspection": {
    src: art + "quality-inspection-preview.webp",
    alt: "First page of the quality inspection checklist with sample and batch fields",
  },
} as const;

export const articleVisuals = {
  "bifold-vs-trifold-wallets": {
    image: visualGuide.folds,
    caption: "Construction illustration. The dashed lines mark each fold.",
    answer:
      "Start with the contents your customer carries. One fold gives two panels. A three-panel trifold makes room for a different layout, with more overlap to check in a loaded sample.",
    social: "bifold-trifold-guide",
  },
  "full-grain-vs-top-grain-leather-wallets": {
    image: visualGuide.layers,
    caption:
      "Schematic hide section. Grain layer and surface treatment describe separate things.",
    answer:
      "Ask for both the hide layer and the surface treatment. Full-grain describes an intact grain surface. Top-grain usually refers to the outer layer, which may have been treated.",
    social: "leather-grain-guide",
  },
  "source-private-label-leather-wallets-india": {
    image: visualGuide.supplier,
    caption:
      "Evaluate each supplier on the same specification, quotation scope and sample criteria.",
    answer:
      "Send one brief to each supplier. Compare what each quote includes, who produces and inspects the wallets, and what the physical sample can confirm.",
    social: "supplier-selection-guide",
  },
  "leather-wallet-sample-approval-checklist": {
    image: visualGuide.inspection,
    caption:
      "Inspection illustration. Compare slot fit, stitch and edge finish, and logo position with the approved reference.",
    answer:
      "Approve a specific sample ID and revision. Record the loaded fit, finish, logo and packing results, plus any evidence that requires a formal test.",
    social: "sample-approval-guide",
  },
} as const;

export function articleVisual(slug: string) {
  return articleVisuals[slug as keyof typeof articleVisuals];
}

export const grainVisuals = {
  "full-grain": {
    src: art + "grain-full.svg",
    alt: "Cross-section with an intact original grain surface",
  },
  "top-grain": {
    src: art + "grain-top.svg",
    alt: "Bracket marks the outer grain layer of the hide",
  },
  "corrected-grain": {
    src: art + "grain-corrected.svg",
    alt: "Schematic contrasts the levelled surface with the original surface above it",
  },
  split: {
    src: art + "grain-split.svg",
    alt: "Schematic shows the detached grain layer above an inner split layer",
  },
} as const;
