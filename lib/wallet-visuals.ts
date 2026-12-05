import type { WalletId, WalletImage } from "./wallets";

// Crops of the existing design renders make interiors legible at selection size.
export const walletInteriors: Record<WalletId, WalletImage> = {
  d1: {
    src: "/images/visual-guide/d1-slim-bifold-interior.webp",
    alt: "D1 slim bifold design render with a tan two-panel interior",
  },
  d2: {
    src: "/images/visual-guide/d2-curved-slot-interior.webp",
    alt: "D2 tan bifold design render with curved slots beside the fold",
  },
  d3: {
    src: "/images/visual-guide/d3-classic-bifold-interior.webp",
    alt: "D3 dark green bifold design render with horizontal card slots",
  },
  d4: {
    src: "/images/visual-guide/d4-structured-bifold-interior.webp",
    alt: "D4 navy organizer bifold design render with layered panels",
  },
  d5: {
    src: "/images/visual-guide/d5-gusset-bifold-interior.webp",
    alt: "D5 tan bifold design render with tall inner panels and a centre fold",
  },
};

export const walletDistinctions: Record<WalletId, string> = {
  d1: "Compact four-slot layout",
  d2: "Curved card openings",
  d3: "Classic six-slot layout",
  d4: "Organizer with an ID-window reference",
  d5: "Taller body with a bill-divider reference",
};
