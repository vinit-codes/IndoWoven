export const buyerResources = [
  {
    slug: "rfq-checklist",
    title: "Leather Wallet Manufacturing RFQ Template",
    description:
      "Assemble the information a supplier needs to quote units, sampling, packing and delivery on a comparable basis.",
    audience:
      "Founders, brand teams and buyers preparing the same enquiry for one or more suppliers.",
    instructions:
      "Complete one line per SKU. Leave undecided items open and ask suppliers to list them separately in the quote. Compare their replies on the same quantity, scope and delivery basis.",
    confirmation:
      "Confirm minimums, quote validity, sampling fees, production responsibilities and the delivery terms included.",
    relatedHref: "/tools/wallet-spec-builder",
    relatedLabel: "Build a wallet manufacturing brief",
    items: [
      "Buyer and project: company, contact, intended buyer segment and target destination.",
      "Model or reference: catalogue ID, permitted artwork or a drawing with key measurements.",
      "Construction: closed and open dimensions, card slots, bill sections, ID window, lining and any hardware.",
      "Materials: proposed leather, surface finish, colour reference, edge finish and stitch colour.",
      "Branding: logo file/version, marking method to evaluate, artwork dimensions and placement.",
      "Order plan: estimated quantity by model and colour, acceptable substitutions and repeat-order expectations.",
      "Packaging: unit pack, label and barcode requirements, carton limits and assortment rules.",
      "Commercial terms: target date, destination, quote basis, requested documents and sample costs to confirm.",
      "Approval: sample needed, inspection requirements, permitted variation and decision-maker.",
    ],
  },
  {
    slug: "sample-approval",
    title: "Leather Wallet Sample Approval Checklist",
    description:
      "Record feedback on a specific sample and document which version should be used as the bulk reference.",
    audience:
      "Product owners and buyers reviewing a wallet sample before signing off a bulk specification.",
    instructions:
      "Use one sheet per sample revision. Record actual measurements and load the cards, notes and IDs specified in the brief. Photograph differences and retain the signed-off sample or reference.",
    confirmation:
      "Agree tolerances, rework and resampling, the exact approved build and which tests require a documented method or lab.",
    relatedHref: "/sampling",
    relatedLabel: "Read the sample approval guide",
    items: [
      "Record buyer, model, SKU, colour, sample identification, revision, date and reviewer.",
      "Check closed and open dimensions and loaded thickness against the agreed measurements.",
      "Load the agreed cards and currency. Check pocket access, retention, fold and closure.",
      "Compare leather shade, grain, lining, stitch colour and edge finish against reference swatches.",
      "Measure logo size and position. Record appearance, legibility and acceptable variation.",
      "Test features specified for the model, including divider, ID window or hardware if present.",
      "Check fit in the unit packaging, branding artwork, label readability and carton marking.",
      "Record disposition: approved, revise and resubmit, or rejected. Attach photos and list required changes.",
      "Confirm accepted changes in writing and identify the sample retained for inspection.",
    ],
  },
  {
    slug: "wallet-specification",
    title: "Wallet Technical Specification Worksheet",
    description:
      "Create a versioned build sheet for your product brief, quote or sample approval.",
    audience:
      "Brand founders and product teams translating a wallet idea or approved sample into an annotated specification.",
    instructions:
      "Identify one model and revision. Record sizes in the same units and attach a drawing with measurement points. Keep requirements separate from preferences and enter the sample reference when approved.",
    confirmation:
      "Confirm material availability, construction feasibility, measurement method and tolerances for each feature.",
    relatedHref: "/products/compare",
    relatedLabel: "Compare reference model specifications",
    items: [
      "Project / buyer / model or SKU / revision / date / approver:",
      "Wallet type / closed width × height × thickness / open width × height / loaded thickness:",
      "Measurement points and tolerances (add a marked drawing):",
      "Leather description, colour reference, thickness range / lining / reinforcement:",
      "Card slots by side / fit dimensions / bill sections and note formats / slip pockets / ID window:",
      "Stitch colour and placement / edge finish / fold and seam details / hardware:",
      "Brand artwork revision / method / dimensions / placement from nearest seams:",
      "Unit packing / label artwork and placement / units per carton / SKU mixing rules:",
      "Approved sample ID / test cards and notes / inspection criteria / permitted variation:",
      "Quantity by SKU / destination / required dates / open decisions and revision history:",
    ],
  },
  {
    slug: "quality-inspection",
    title: "Leather Wallet Quality Inspection Checklist",
    description:
      "Use the approved sample and the agreed specification to record appearance, function and packing checks.",
    audience:
      "Buyers and inspectors checking a batch against a written specification and approved sample.",
    instructions:
      "Use the agreed sampling plan. Record the units checked, actual findings, affected SKU and photo ID. Categorize each issue and capture the disposition before dispatch.",
    confirmation:
      "Agree acceptance criteria, sampling and recheck procedures, issue ownership and any physical or laboratory tests.",
    relatedHref: "/quality-control",
    relatedLabel: "Read the buyer quality guide",
    items: [
      "Record order, batch, model, colour, inspector, date and approved sample ID.",
      "Use the sampling plan agreed with the buyer. Record cartons and units checked.",
      "Measure at the specified points and record values alongside the accepted ranges.",
      "Compare colour and grain in consistent light. Note scratches, stains or other defects.",
      "Check stitch continuity and loose threads, edge condition, lining and fold alignment.",
      "Test card and currency fit, window clarity and any specified hardware or divider.",
      "Compare logo legibility, dimensions and placement against the approved reference.",
      "Check unit labels, packaging condition, assortment and carton count or marks.",
      "Record affected quantities, photos, disposition and owner of each corrective action.",
    ],
  },
] as const;

export const resourceVersion = "1.1";
export type BuyerResource = (typeof buyerResources)[number];

export function editableResource(resource: BuyerResource) {
  return [
    "INDOWOVEN | BUYER RESOURCES",
    resource.title,
    `Template v${resourceVersion}`,
    "",
    resource.description,
    `For: ${resource.audience}`,
    `Instructions: ${resource.instructions}`,
    "",
    "Project / SKU: __________________________   Date / revision: __________________",
    "",
    ...resource.items.map((item, index) =>
      [
        `${index + 1}. ${item}`,
        "   Decision / observations: __________________________________________________",
        "   Evidence / owner: ________________________________________________________",
        "",
      ].join("\n"),
    ),
    "MANUFACTURER CONFIRMATION",
    resource.confirmation,
    "Confirmed by / date / remaining questions: ___________________________________",
    "",
    "Buyer worksheet. Agree the final specification, tests and commercial terms with your supplier.",
  ].join("\n");
}
