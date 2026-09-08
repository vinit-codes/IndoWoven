export type Wallet = { id: string; code: string; title: string; tagline: string; description: string; category: string; images: string[]; specs: { label: string; value: string }[] };

const image = (folder: string, file: string) => `/images/wallets/${folder}/${file}`;
const names = {
  brown1: "ChatGPT Image Sep 8, 2026, 12_36_40 PM.png",
  brown1Alt: "ChatGPT Image Sep 8, 2026, 12_05_36 PM.png",
  brownBifold: "ChatGPT Image Sep 8, 2026, 12_36_54 PM.png",
  brownBifoldAlt: "ChatGPT Image Sep 8, 2026, 12_36_49 PM.png",
  black: "ChatGPT Image Sep 8, 2026, 12_36_44 PM.png",
  blackAlt: "ChatGPT Image Sep 8, 2026, 12_37_19 PM.png",
  green: "ChatGPT Image Sep 8, 2026, 12_37_11 PM.png",
  greenAlt: "ChatGPT Image Sep 8, 2026, 12_37_15 PM.png",
};

export const heroImages = [image("group", "ChatGPT Image Sep 8, 2026, 12_36_29 PM.png"), image("group", "ChatGPT Image Sep 8, 2026, 12_36_19 PM.png")];

export const wallets: Wallet[] = [
  { id: "d1", code: "D1", title: "Slim Bifold", tagline: "Slim. Clean. Everyday.", description: "A lightweight bifold with a compact footprint and practical four-card storage for a clean everyday carry.", category: "Bifold Wallet", images: [image("brown1", names.brown1), image("brown1", names.brown1Alt)], specs: [{ label: "Closed / empty", value: "112 × 85 × 8–9 mm" }, { label: "Card capacity", value: "4 (2 per side)" }, { label: "Bill compartment", value: "162 × 80 mm" }] },
  { id: "d2", code: "D2", title: "Classic Bifold", tagline: "Balanced capacity. Refined construction.", description: "A slightly taller six-card bifold with a generous bill compartment and a more substantial hand-feel.", category: "Bifold Wallet", images: [image("brownbifold", names.brownBifold), image("brownbifold", names.brownBifoldAlt)], specs: [{ label: "Closed / empty", value: "122 × 90 × 10–11 mm" }, { label: "Card capacity", value: "6 (3 per side)" }, { label: "Bill compartment", value: "167 × 82 mm" }] },
  { id: "d3", code: "D3", title: "Compact Bifold", tagline: "Compact symmetry.", description: "A balanced six-card bifold designed to stay compact without sacrificing a full bill compartment.", category: "Bifold Wallet", images: [image("blackbifold", names.black), image("blackbifold", names.blackAlt)], specs: [{ label: "Closed / empty", value: "115 × 82 × 9–10 mm" }, { label: "Card capacity", value: "6 (3 per side)" }, { label: "Bill compartment", value: "162 × 78 mm" }] },
  { id: "d4", code: "D4", title: "Structured Bifold", tagline: "Structured storage.", description: "A higher-capacity bifold with layered organization for buyers who prioritize everyday carrying capacity.", category: "Bifold Wallet", images: [image("green", names.green), image("green", names.greenAlt)], specs: [{ label: "Closed / empty", value: "122 × 85 × 11–12 mm" }, { label: "Card capacity", value: "6 main + 2 slip pockets" }, { label: "Bill compartment", value: "168 × 78 mm" }] },
  { id: "d5", code: "D5", title: "Terra Bifold", tagline: "Universal format. Multi-currency architecture.", description: "A compact-square bifold with six card slots, large slip pockets and a center bill divider for broader multi-currency use.", category: "Bifold Wallet", images: [image("brownbifold", "ChatGPT Image Sep 8, 2026, 12_37_34 PM.png"), image("brownbifold", "ChatGPT Image Sep 8, 2026, 12_00_35 PM.png")], specs: [{ label: "Closed / empty", value: "120 × 100 × 13 mm" }, { label: "Card capacity", value: "6 + 2 slip pockets" }, { label: "Bill compartment", value: "168 × 83 mm" }] },
];
