import { contact } from "./site";
import { wallets } from "./wallets";

// Leave headroom for client and redirect URL handling. This is an app limit.
export const whatsappPrefillLimit = 4_000;

export function whatsappEnquiryMessage(fields: FormData, reviewedBrief?: string) {
  const value = (name: string) => String(fields.get(name) ?? "").trim();
  const section = (title: string, answers: [string, string][]) =>
    [
      `*${title}*`,
      ...answers
        .filter(([, answer]) => answer)
        .map(([label, answer]) => `${label}: ${answer}`),
    ].join("\n");
  const buyerDetails = section("Buyer Details", [
    ["Name", value("from_name")],
    ["Company", value("company")],
    ["Email", value("from_email")],
    ["Phone", value("phone")],
    ["Destination", value("destination")],
    ["Buyer type", value("buyer_type")],
    ["Company website", value("website")],
  ]);
  const enquiryType = value("request_type") === "sample"
    ? "Sample request"
    : "Bulk quotation";
  const model = wallets.find(({ id }) => id === value("wallet_model"));
  const preferences: [string, string][] = [
    ["Leather", value("material")],
    ["Colour", value("colour")],
    ["Branding", value("branding")],
    ["Packaging", value("packaging")],
  ];
  const notes = value("requirements");

  return [
    "*New Manufacturing Enquiry — IndoWoven*",
    buyerDetails,
    reviewedBrief
      ? section("Manufacturing Requirements", [["Enquiry type", enquiryType]])
      : section("Manufacturing Requirements", [
          [
            "Wallet model",
            model
              ? `${model.code} ${model.title}`
              : value("wallet_model") || "Still deciding",
          ],
          ["Estimated quantity", value("quantity") || "To be agreed"],
          ["Enquiry type", enquiryType],
          ["Target delivery date", value("delivery")],
        ]),
    reviewedBrief ? `*Reviewed Manufacturing Brief*\n${reviewedBrief}` : "",
    !reviewedBrief && preferences.some(([, answer]) => answer)
      ? section("Customization Preferences", preferences)
      : "",
    !reviewedBrief && notes ? `*Additional Requirements*\n${notes}` : "",
    "Please share the relevant manufacturing feasibility, sampling process and quotation details.",
  ]
    .filter(Boolean)
    .join("\n\n");
}

export function whatsappPrefillUrl(message: string) {
  const query = new URLSearchParams({ text: message })
    .toString()
    .replace(/\+/g, "%20");
  const url = `${contact.whatsapp}?${query}`;
  return url.length <= whatsappPrefillLimit ? url : null;
}
