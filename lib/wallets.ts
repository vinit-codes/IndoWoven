export type Wallet = {
  id: string;
  code: string;
  title: string;
  tagline: string;
  description: string;
  category: string;
  images: string[];
  specs: { label: string; value: string }[];
};

// Keep product media grouped by model so gallery images cannot cross products.
const image = (folder: string, file: string) =>
  `/images/wallets/${folder}/${file}`;

export const heroImages = [
  image("group", "ChatGPT Image Sep 8, 2026, 12_36_29 PM.png"),
  image("group", "ChatGPT Image Sep 8, 2026, 12_36_19 PM.png"),
  image("group", "ChatGPT Image Sep 8, 2026, 11_54_41 AM.png"),
];

// This is the single source of truth for both the catalogue and product pages.
export const wallets: Wallet[] = [
  {
    id: "d1",
    code: "D1",
    title: "Slim Bifold",
    tagline: "Top-Grain Leather Wallet",
    description:
      "A slim everyday bifold with a compact profile and clean interior layout. Designed for practical daily use while keeping bulk low, making it suitable for private-label retail, gifting, and export collections.",
    category: "Bifold Wallet",
    images: [
      image("slim-bifold", "ChatGPT Image Sep 14, 2026, 07_33_40 PM.png"),
      image("slim-bifold", "ChatGPT Image Sep 8, 2026, 12_05_36 PM.png"),
      image("slim-bifold", "ChatGPT Image Sep 8, 2026, 12_36_40 PM.png"),
    ],
    specs: [
      { label: "Closed size", value: "112 × 85 × 8–9 mm" },
      { label: "Loaded thickness", value: "12–14 mm" },
      { label: "Bill compartment", value: "162 × 80 mm" },
      { label: "Card slot size", value: "86 × 60 mm" },
      { label: "Card capacity", value: "4 slots (2 per side)" },
      { label: "Material", value: "Top-grain vegetable-tanned leather" },
      { label: "Markets", value: "Singapore | Hong Kong | UAE" },
      { label: "Currency fit", value: "HKD 100 note (150 × 75 mm)" },
    ],
  },
  {
    id: "d2",
    code: "D2",
    title: "Curved-Slot Bifold",
    tagline: "Top-Grain Leather Wallet",
    description:
      "A refined bifold distinguished by its curved card-slot layout and premium presentation. It offers a fuller profile and practical organization, making it suitable for elevated private-label and export collections.",
    category: "Bifold Wallet",
    images: [
      image("curved-slot-bifold", "ChatGPT Image Sep 8, 2026, 12_00_35 PM.png"),
      image("curved-slot-bifold", "ChatGPT Image Sep 8, 2026, 12_36_49 PM.png"),
      image("curved-slot-bifold", "ChatGPT Image Sep 8, 2026, 12_37_08 PM.png"),
      image("curved-slot-bifold", "ChatGPT Image Sep 8, 2026, 12_37_34 PM.png"),
    ],
    specs: [
      { label: "Closed size", value: "122 × 90 × 10–11 mm" },
      { label: "Loaded thickness", value: "15–16 mm" },
      { label: "Bill compartment", value: "167 × 82 mm" },
      { label: "Card slot size", value: "88 × 62 mm" },
      { label: "Card capacity", value: "6 slots (3 per side)" },
      { label: "Material", value: "Top-grain vegetable-tanned leather" },
      { label: "Markets", value: "Japan | Australia | New Zealand" },
      { label: "Currency fit", value: "JPY 10,000 note (160 × 76 mm)" },
    ],
  },
  {
    id: "d3",
    code: "D3",
    title: "Classic Bifold",
    tagline: "Top-Grain Leather Wallet",
    description:
      "A classic bifold with a balanced six-slot layout and a clean everyday silhouette. Its straightforward construction and compact proportions make it a versatile choice for private-label retail and gifting programs.",
    category: "Bifold Wallet",
    images: [
      image("classic-bifold", "ChatGPT Image Sep 8, 2026, 12_36_46 PM.png"),
      image("classic-bifold", "ChatGPT Image Sep 8, 2026, 12_37_11 PM.png"),
      image("classic-bifold", "ChatGPT Image Sep 8, 2026, 12_37_15 PM.png"),
      image("classic-bifold", "ChatGPT Image Sep 8, 2026, 12_37_23 PM.png"),
      image("classic-bifold", "ChatGPT Image Sep 8, 2026, 12_37_26 PM.png"),
    ],
    specs: [
      { label: "Closed size", value: "115 × 82 × 9–10 mm" },
      { label: "Loaded thickness", value: "14–15 mm" },
      { label: "Bill compartment", value: "162 × 78 mm" },
      { label: "Card slot size", value: "88 × 60 mm" },
      { label: "Card capacity", value: "6 slots (3 per side)" },
      { label: "Material", value: "Top-grain vegetable-tanned leather" },
      { label: "Markets", value: "South Korea | Vietnam | UAE (secondary)" },
      { label: "Currency fit", value: "KRW 50,000 note (154 × 68 mm)" },
    ],
  },
  {
    id: "d4",
    code: "D4",
    title: "Structured Bifold",
    tagline: "Top-Grain Leather Wallet",
    description:
      "A structured organizer-style bifold developed for buyers who need more internal organization. The layout provides additional storage capacity while maintaining a clean premium presentation for export and private-label collections.",
    category: "Bifold Wallet",
    images: [
      image("structured-bifold", "ChatGPT Image Sep 8, 2026, 12_36_44 PM.png"),
      image("structured-bifold", "ChatGPT Image Sep 8, 2026, 12_37_19 PM.png"),
      image("structured-bifold", "ChatGPT Image Sep 8, 2026, 12_37_30 PM.png"),
      image("structured-bifold", "ChatGPT Image Sep 8, 2026, 12_37_38 PM.png"),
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
        value: "90 × 65 mm clear PVC (as per approved specification sheet)",
      },
      { label: "Material", value: "Top-grain leather" },
      { label: "Markets", value: "Philippines | UAE | Singapore (secondary)" },
      { label: "Currency fit", value: "PHP 1,000 note (160 × 66 mm)" },
    ],
  },
  {
    id: "d5",
    code: "D5",
    title: "Gusset Bifold",
    tagline: "Top-Grain Leather Wallet",
    description:
      "A taller gusset bifold designed for higher storage capacity and multi-currency use. The construction combines a roomy profile with added organization, making it suitable for premium retail, travel, and export-focused collections.",
    category: "Bifold Wallet",
    images: [
      image("gusset-bifold", "ChatGPT Image Sep 8, 2026, 12_36_49 PM.png"),
      image("gusset-bifold", "ChatGPT Image Sep 8, 2026, 12_36_51 PM.png"),
      image("gusset-bifold", "ChatGPT Image Sep 8, 2026, 12_37_08 PM.png"),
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
      { label: "Material", value: "Top-grain leather" },
      { label: "Currency fit", value: "JPY 10,000 + PHP 1,000" },
    ],
  },
];
