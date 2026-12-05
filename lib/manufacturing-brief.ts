import {
  materialChoices,
  readMaterial,
  type MaterialChoice,
} from "./material-library";
import { knownWalletIds, wallets, type WalletId } from "./wallets";

export const briefPath = "/tools/wallet-spec-builder";
export const briefVersion = "1.0";
export const briefDisclaimer =
  "Buyer-prepared request for review. Final production specifications, feasibility, prices and commercial terms require written manufacturer confirmation.";
export const maxOrderQuantity = 10_000_000;

export const stages = [
  {
    title: "Wallet design",
    introduction:
      "Start from a catalogue design, your own reference or a direction you want help choosing.",
  },
  {
    title: "Material & construction",
    introduction:
      "Set preferences for feel, finish and construction. Confirm materials against a physical sample.",
  },
  {
    title: "Branding & packaging",
    introduction:
      "Describe what you want a buyer to see on the wallet and when opening its packaging.",
  },
  {
    title: "Quantity & delivery",
    introduction:
      "Share what is known about the first order and destination. Estimates are welcome.",
  },
  {
    title: "Review brief",
    introduction:
      "Review your inputs and the items to confirm before a supplier can quote.",
  },
] as const;

export const briefFields = {
  reference: { label: "Custom design reference or description", limit: 450 },
  dimensions: { label: "Approximate dimensions and units", limit: 160 },
  cardSlots: { label: "Card slots", limit: 120 },
  cash: { label: "Cash compartment and note sizes", limit: 150 },
  coinId: { label: "Coin pocket or ID window", limit: 150 },
  functionality: { label: "Other functional requirements", limit: 300 },
  materialDetail: { label: "Material, tannage or finish notes", limit: 220 },
  tannage: { label: "Tannage preference", limit: 100 },
  finish: { label: "Surface finish preference", limit: 100 },
  colour: { label: "Colour or swatch reference", limit: 150 },
  thickness: { label: "Leather thickness and units", limit: 120 },
  stitching: { label: "Stitching preference", limit: 140 },
  edge: { label: "Edge finish", limit: 140 },
  lining: { label: "Lining preference", limit: 140 },
  logoPlacement: { label: "Logo placement", limit: 150 },
  logoMethod: { label: "Branding method", limit: 150 },
  packaging: { label: "Packaging preference or requirements", limit: 300 },
  distribution: { label: "Colour distribution or SKU mix", limit: 300 },
  destination: { label: "Destination country", limit: 90 },
  timing: { label: "Desired launch or delivery window", limit: 160 },
  notes: { label: "Other manufacturing notes or questions", limit: 1500 },
} as const;

export type BriefTextField = keyof typeof briefFields;
export type Brief = {
  modelIds: WalletId[];
  material: MaterialChoice | "";
  fields: Partial<Record<BriefTextField, string>>;
  recommendation: boolean;
  quantities: Partial<Record<WalletId, string>>;
  total: string;
  rfid: "" | "requested" | "not-needed" | "discuss";
  logo: "" | "required" | "not-needed" | "discuss";
  artwork: "" | "ready" | "in-progress" | "discuss";
};

export type BriefRow = {
  label: string;
  value: string;
  status: "Requirement" | "Preference" | "Recommend" | "Confirm";
};
export type BriefSection = { title: string; rows: BriefRow[] };

export function emptyBrief(
  modelIds: WalletId[],
  material: Brief["material"],
): Brief {
  return {
    modelIds,
    material,
    fields: {},
    recommendation: false,
    quantities: {},
    total: "",
    rfid: "",
    logo: "",
    artwork: "",
  };
}

export function withLogoRequirement(brief: Brief, logo: Brief["logo"]): Brief {
  if (logo !== "not-needed") return { ...brief, logo };
  return {
    ...brief,
    logo,
    artwork: "",
    fields: { ...brief.fields, logoMethod: "", logoPlacement: "" },
  };
}

export function withBrandingMethod(brief: Brief, method: string): Brief {
  return {
    ...brief,
    logo: method && brief.logo === "not-needed" ? "required" : brief.logo,
    fields: { ...brief.fields, logoMethod: briefText("logoMethod", method) },
  };
}

export function briefText(field: BriefTextField, input: string) {
  return input
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .slice(0, briefFields[field].limit);
}

export function quantityValue(input: string) {
  const value = Number(input);
  return /^\d+$/.test(input) &&
    Number.isInteger(value) &&
    value > 0 &&
    value <= maxOrderQuantity
    ? value
    : undefined;
}

export function quantityIssue(brief: Brief) {
  const values = [
    brief.total,
    ...brief.modelIds.map((id) => brief.quantities[id] ?? ""),
  ];
  if (values.some((value) => value && quantityValue(value) === undefined)) {
    return "Use whole numbers between 1 and 10,000,000, or leave the quantity blank.";
  }
  const entered = brief.modelIds.map((id) =>
    quantityValue(brief.quantities[id] ?? ""),
  );
  const sum = entered.reduce<number>(
    (total, amount) => total + (amount ?? 0),
    0,
  );
  const total = quantityValue(brief.total);
  if (
    total &&
    (sum > total ||
      (entered.length > 0 &&
        entered.every((amount) => amount !== undefined) &&
        sum !== total))
  ) {
    return "The estimated total and entered model quantities disagree. Adjust the amounts or leave the total blank.";
  }
  return "";
}

export function makeBriefSections(brief: Brief): BriefSection[] {
  const input = (
    field: BriefTextField,
    status: BriefRow["status"],
  ): BriefRow => {
    const value = briefText(field, brief.fields[field] ?? "").trim();
    return {
      label: briefFields[field].label,
      value: value || "To be agreed",
      status: value ? status : "Confirm",
    };
  };
  const choice = (
    label: string,
    value: string,
    status: BriefRow["status"],
  ): BriefRow => ({
    label,
    value: value || "To be agreed",
    status: value ? status : "Confirm",
  });
  const models = knownWalletIds(brief.modelIds).map((id) =>
    wallets.find((wallet) => wallet.id === id)!,
  );
  const material = readMaterial(brief.material);
  const logo = {
    required: "Brand mark requested",
    "not-needed": "Unbranded",
    discuss: "Discuss branding options",
  };
  const feature = {
    requested: "Requested. Confirm construction and test evidence.",
    "not-needed": "No requirement",
    discuss: "Discuss whether to include it",
  };
  const artwork = {
    ready: "Artwork available to share separately",
    "in-progress": "Artwork in development",
    discuss: "Help with artwork specifications",
  };
  return [
    {
      title: "Wallet design",
      rows: [
        choice(
          "Catalogue models",
          models.map((wallet) => `${wallet.code} ${wallet.title}`).join(", "),
          "Preference",
        ),
        input("reference", "Requirement"),
        input("dimensions", "Requirement"),
        input("cardSlots", "Requirement"),
        input("cash", "Requirement"),
        input("coinId", "Requirement"),
        input("functionality", "Requirement"),
      ],
    },
    {
      title: "Material & construction",
      rows: [
        choice(
          "Leather preference",
          material ? materialChoices[material] : "",
          material === "help-me-choose" ? "Recommend" : "Preference",
        ),
        input("tannage", "Preference"),
        input("finish", "Preference"),
        input("materialDetail", "Preference"),
        input("colour", "Preference"),
        input("thickness", "Preference"),
        input("stitching", "Preference"),
        input("edge", "Preference"),
        input("lining", "Preference"),
        choice(
          "RFID layer",
          brief.rfid ? feature[brief.rfid] : "",
          brief.rfid === "discuss" ? "Recommend" : "Requirement",
        ),
      ],
    },
    {
      title: "Branding & packaging",
      rows: [
        choice(
          "Logo requirement",
          brief.logo ? logo[brief.logo] : "",
          brief.logo === "discuss" ? "Recommend" : "Requirement",
        ),
        ...(brief.logo === "not-needed" ? [] : [
          input("logoPlacement", "Preference"),
          input("logoMethod", "Preference"),
          choice(
            "Artwork",
            brief.artwork ? artwork[brief.artwork] : "",
            brief.artwork === "discuss" ? "Recommend" : "Preference",
          ),
        ]),
        input("packaging", "Preference"),
      ],
    },
    {
      title: "Quantity & delivery",
      rows: [
        choice(
          "Estimated total units",
          String(quantityValue(brief.total) ?? ""),
          "Preference",
        ),
        ...models.map((model) =>
          choice(
            `${model.code} estimated units`,
            String(quantityValue(brief.quantities[model.id] ?? "") ?? ""),
            "Preference",
          ),
        ),
        input("distribution", "Preference"),
        input("destination", "Requirement"),
        input("timing", "Preference"),
      ],
    },
    {
      title: "Open questions & confirmations",
      rows: [
        input("notes", "Requirement"),
        ...(brief.recommendation
          ? [
              choice(
                "Supplier guidance",
                "Recommend practical options for the open decisions in this brief.",
                "Recommend",
              ),
            ]
          : []),
        choice(
          "Sampling and feasibility",
          "Confirm model, construction, material availability, branding, tolerances and sample approval criteria.",
          "Confirm",
        ),
        choice(
          "Commercial terms",
          "Confirm MOQ by SKU, quote scope, sample charges, timing, and delivery responsibilities.",
          "Confirm",
        ),
      ],
    },
  ];
}

export function formatBrief(sections: BriefSection[], generated: string) {
  return [
    "INDOWOVEN | WALLET MANUFACTURING BRIEF",
    `Generated ${generated} · Format v${briefVersion}`,
    briefDisclaimer,
    ...sections.flatMap(({ title, rows }) => [
      "",
      title.toUpperCase(),
      ...rows.map(
        ({ label, value, status }) =>
          `- ${label} [${status}]: ${value.replace(/\n/g, "\n  ")}`,
      ),
    ]),
  ].join("\n");
}

