export const walletIds = ["d1", "d2", "d3", "d4", "d5"] as const;
export type WalletId = (typeof walletIds)[number];

export function knownWalletIds(values: unknown): WalletId[] {
  if (!Array.isArray(values)) return [];
  return [
    ...new Set(values.filter((id): id is WalletId => walletIds.includes(id))),
  ];
}

export type Wallet = {
  id: WalletId;
  code: string;
  title: string;
  tagline: string;
  description: string;
  category: string;
  construction: string;
  positioning: string;
  imageProvenance: "ai-design-reference" | "physical-sample";
  verified?: {
    openSize?: string;
    coinPocket?: string;
    brandingPositions?: string;
    materialOptions?: string;
    sampleAvailability?: string;
  };
  images: WalletImage[];
  specs: { label: string; value: string }[];
};

export type WalletImage = { src: string; alt: string };

export const walletIllustrationNotice =
  "AI-generated design references. Request a physical sample to confirm the finish and construction.";

const image = (folder: string, file: string, alt: string): WalletImage => ({
  src: `/images/wallets/${folder}/${file}.webp`,
  alt: `Design render of ${alt}`,
});

export const collectionImage = {
  src: "/images/wallets/bifold-wallet-collection-overhead.webp",
  alt: "Design render of five tan, green and navy bifold wallets arranged in a fan",
  width: 1448,
  height: 1086,
};

// Each size follows the container padding, grid gaps and column count at the layout breakpoints.
export const walletCardSizes =
  "(min-width: 1280px) 390px, (min-width: 1024px) calc((100vw - 112px) / 3), (min-width: 640px) calc((100vw - 72px) / 2), calc(100vw - 32px)";

// This is the single source of truth for both the catalogue and product pages.
export const wallets: Wallet[] = [
  {
    id: "d1",
    code: "D1",
    title: "Slim Bifold",
    tagline: "Bifold Leather Wallet Design",
    description:
      "A slim everyday bifold with a compact profile and clean interior layout. Designed for practical daily use while keeping bulk low, making it suitable for private-label retail, gifting, and export collections.",
    category: "Bifold Wallet",
    construction: "Slim bifold with two card slots per side",
    positioning:
      "Compact everyday carry. Review the fold with the expected card load.",
    imageProvenance: "ai-design-reference",
    images: [
      image(
        "slim-bifold",
        "slim-bifold-tan-folded-angle",
        "a tan slim bifold standing partly folded, with stitching around the outer edge",
      ),
      image(
        "slim-bifold",
        "slim-bifold-tan-interior",
        "the tan slim bifold open with the inner pockets and stitching visible",
      ),
      image(
        "slim-bifold",
        "slim-bifold-tan-exterior",
        "the tan slim bifold opened to show its stitched exterior",
      ),
    ],
    specs: [
      { label: "Closed size", value: "112 × 85 × 8–9 mm" },
      { label: "Loaded thickness", value: "12–14 mm" },
      { label: "Bill compartment", value: "162 × 80 mm" },
      { label: "Card slot size", value: "86 × 60 mm" },
      { label: "Card capacity", value: "4 slots (2 per side)" },
      {
        label: "Reference material",
        value: "Top-grain vegetable-tanned leather",
      },
      { label: "Currency fit", value: "HKD 100 note (150 × 75 mm)" },
    ],
  },
  {
    id: "d2",
    code: "D2",
    title: "Curved-Slot Bifold",
    tagline: "Bifold Leather Wallet Design",
    description:
      "A refined bifold distinguished by its curved card-slot layout and premium presentation. It offers a fuller profile and practical organization, making it suitable for elevated private-label and export collections.",
    category: "Bifold Wallet",
    construction: "Bifold with curved card-slot openings",
    positioning:
      "An interior-led style for a range that highlights card access and details.",
    imageProvenance: "ai-design-reference",
    images: [
      image(
        "curved-slot-bifold",
        "curved-slot-bifold-tan-angled-interior",
        "the tan curved-slot bifold with curved card-slot edges visible at an angle",
      ),
      image(
        "curved-slot-bifold",
        "curved-slot-bifold-tan-open-interior",
        "the tan curved-slot bifold open with the curved card slots clearly visible",
      ),
    ],
    specs: [
      { label: "Closed size", value: "122 × 90 × 10–11 mm" },
      { label: "Loaded thickness", value: "15–16 mm" },
      { label: "Bill compartment", value: "167 × 82 mm" },
      { label: "Card slot size", value: "88 × 62 mm" },
      { label: "Card capacity", value: "6 slots (3 per side)" },
      {
        label: "Reference material",
        value: "Top-grain vegetable-tanned leather",
      },
      { label: "Currency fit", value: "JPY 10,000 note (160 × 76 mm)" },
    ],
  },
  {
    id: "d3",
    code: "D3",
    title: "Classic Bifold",
    tagline: "Bifold Leather Wallet Design",
    description:
      "A classic bifold with a balanced six-slot layout and a clean everyday silhouette. Its straightforward construction and compact proportions make it a versatile choice for private-label retail and gifting programs.",
    category: "Bifold Wallet",
    construction: "Classic horizontal-slot bifold",
    positioning: "A core everyday style for a tightly edited first collection.",
    imageProvenance: "ai-design-reference",
    images: [
      image(
        "classic-bifold",
        "classic-bifold-green-interior",
        "an open dark green classic bifold with horizontal card slots on both sides",
      ),
      image(
        "classic-bifold",
        "classic-bifold-green-card-slot-detail",
        "the stitched green card-slot panels inside the classic bifold",
      ),
      image(
        "classic-bifold",
        "classic-bifold-green-exterior",
        "the green classic bifold exterior opened flat",
      ),
      image(
        "classic-bifold",
        "classic-bifold-green-open-angle",
        "the green classic bifold interior viewed at an angle",
      ),
      image(
        "classic-bifold",
        "classic-bifold-green-folded-angle",
        "the green classic bifold partly folded, with the stitched outer panel facing forward",
      ),
    ],
    specs: [
      { label: "Closed size", value: "115 × 82 × 9–10 mm" },
      { label: "Loaded thickness", value: "14–15 mm" },
      { label: "Bill compartment", value: "162 × 78 mm" },
      { label: "Card slot size", value: "88 × 60 mm" },
      { label: "Card capacity", value: "6 slots (3 per side)" },
      {
        label: "Reference material",
        value: "Top-grain vegetable-tanned leather",
      },
      { label: "Currency fit", value: "KRW 50,000 note (154 × 68 mm)" },
    ],
  },
  {
    id: "d4",
    code: "D4",
    title: "Structured Bifold",
    tagline: "Bifold Leather Wallet Design",
    description:
      "A structured organizer-style bifold developed for buyers who need more internal organization. The layout provides additional storage capacity while maintaining a clean premium presentation for export and private-label collections.",
    category: "Bifold Wallet",
    construction:
      "Organizer bifold with slip pockets and an ID window in the design",
    positioning:
      "An option for ranges that need a dedicated visible ID position.",
    imageProvenance: "ai-design-reference",
    images: [
      image(
        "structured-bifold",
        "structured-bifold-navy-interior",
        "the navy structured bifold opened to show its horizontal card-slot panels",
      ),
      image(
        "structured-bifold",
        "structured-bifold-navy-folded-angle",
        "the navy structured bifold standing partly folded with its outer stitching visible",
      ),
      image(
        "structured-bifold",
        "structured-bifold-navy-exterior",
        "the navy structured bifold exterior with its center fold visible",
      ),
      image(
        "structured-bifold",
        "structured-bifold-navy-angled-interior",
        "the navy structured bifold's card slots and stitched edges viewed at an angle",
      ),
    ],
    specs: [
      { label: "Closed size", value: "122 × 85 × 11–12 mm" },
      { label: "Loaded thickness", value: "17–18 mm" },
      { label: "Bill compartment", value: "168 × 78 mm" },
      { label: "Card slot size", value: "88 × 62 mm" },
      { label: "Main card capacity", value: "6 slots (3 per side)" },
      {
        label: "Additional storage",
        value: "2 slip pockets (1 per side, full height)",
      },
      {
        label: "ID window",
        value: "90 × 65 mm clear PVC",
      },
      { label: "Reference material", value: "Top-grain leather" },
      { label: "Currency fit", value: "PHP 1,000 note (160 × 66 mm)" },
    ],
  },
  {
    id: "d5",
    code: "D5",
    title: "Gusset Bifold",
    tagline: "Bifold Leather Wallet Design",
    description:
      "A taller gusset bifold designed for higher storage capacity and multi-currency use. The construction combines a roomy profile with added organization, making it suitable for premium retail, travel, and export-focused collections.",
    category: "Bifold Wallet",
    construction:
      "Tall bifold with a spine gusset and center bill divider in the design",
    positioning:
      "A taller option for buyers comparing capacity and note separation.",
    imageProvenance: "ai-design-reference",
    images: [
      image(
        "gusset-bifold",
        "gusset-bifold-tan-open-interior",
        "the tan gusset bifold interior with the center fold and stitched panels visible",
      ),
      image(
        "gusset-bifold",
        "gusset-bifold-tan-exterior",
        "the tan gusset bifold exterior with the center fold visible",
      ),
      image(
        "gusset-bifold",
        "gusset-bifold-tan-folded-angle",
        "the tan gusset bifold standing partly folded",
      ),
    ],
    specs: [
      { label: "Closed size", value: "120 × 100 × 13 mm" },
      { label: "Loaded thickness", value: "15–16 mm" },
      { label: "Bill compartment", value: "168 × 83 mm" },
      { label: "Spine gusset at fold", value: "7–8 mm" },
      { label: "Card slot size", value: "88 × 62 mm" },
      { label: "Card capacity", value: "6 slots (3 per side)" },
      { label: "Slip pockets", value: "2 total, 85 × 85 mm each" },
      { label: "Center bill divider", value: "Yes" },
      { label: "Reference material", value: "Top-grain leather" },
      { label: "Currency fit", value: "JPY 10,000 + PHP 1,000" },
    ],
  },
];
