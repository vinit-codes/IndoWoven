import type { MaterialChoice } from "./material-library";

type AnalyticsEvent =
  | "page_view"
  | "view_product"
  | "view_collection"
  | "click_request_quote"
  | "start_quote_form"
  | "click_email"
  | "click_phone"
  | "click_whatsapp"
  | "request_sample"
  | "design_compare_started"
  | "model_shortlisted"
  | "model_removed_from_shortlist"
  | "material_selected"
  | "rfq_builder_started"
  | "rfq_builder_completed"
  | "rfq_brief_exported"
  | "resource_downloaded"
  | "quote_from_rfq"
  | "whatsapp_enquiry_opened"
  | "insight_to_buyer_tool";

type AnalyticsParameters = {
  product_model?: string;
  resource?: string;
  model_count?: number;
  material_choice?: MaterialChoice;
  method?: "copy" | "print" | "text";
  enquiry_source?: "brief" | "contact";
  destination_type?: "products" | "materials" | "brief" | "resources";
};

type PageContext = { page_location: string; page_referrer: string };
let page: PageContext | undefined;

const sources = [
  "linkedin",
  "instagram",
  "youtube",
  "pinterest",
  "reddit",
  "google",
];
const mediums = ["social", "organic", "referral", "video"];

export function safeReferrer(
  raw: string,
  origin: string,
  publicPaths: readonly string[],
) {
  try {
    const url = new URL(raw);
    if (!["https:", "http:"].includes(url.protocol)) return "";
    if (url.origin === origin)
      return (
        url.origin + (publicPaths.includes(url.pathname) ? url.pathname : "/")
      );
    return url.origin;
  } catch {
    return "";
  }
}

export function acquisitionParameters(search: string) {
  const query = new URLSearchParams(search);
  const source = query.get("utm_source")?.toLowerCase();
  const medium = query.get("utm_medium")?.toLowerCase();
  if (
    !source ||
    !medium ||
    !sources.includes(source) ||
    !mediums.includes(medium)
  )
    return {};
  return { campaign_source: source, campaign_medium: medium };
}

export function setAnalyticsPage(context: PageContext) {
  page = context;
}

export function track(
  event: AnalyticsEvent,
  parameters?: AnalyticsParameters & ReturnType<typeof acquisitionParameters>,
) {
  if (typeof window === "undefined" || !page) return;
  const browser = window as Window & { gtag?: (...args: unknown[]) => void };
  try {
    browser.gtag?.("event", event, { ...page, ...parameters });
  } catch {
    // Measurement is optional to the buyer journey.
  }
}
