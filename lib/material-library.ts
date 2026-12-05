// These categories describe preferences a supplier can investigate, not stock.
export const materialChoices = {
  "help-me-choose": "Help me choose",
  "full-grain": "Full-grain leather",
  "top-grain": "Top-grain leather (ask about correction)",
  "corrected-grain": "Corrected-grain leather",
  split: "Split leather (ask about finish)",
  other: "I have another material in mind",
} as const;

export type MaterialChoice = keyof typeof materialChoices;

export function readMaterial(value: unknown): MaterialChoice | "" {
  return typeof value === "string" && Object.hasOwn(materialChoices, value)
    ? (value as MaterialChoice)
    : "";
}

export const leatherReferences = {
  glossary:
    "https://www.leatherworkinggroup.com/learn-more/features/74-essential-leather-industry-terms/",
  processing:
    "https://www.leatherworkinggroup.com/fileadmin/uploads/lwg/LN_Guide_to_Modern_Leather_Making__Concise.pdf#page=26",
} as const;
