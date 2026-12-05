type BuyerSection = {
  heading: string;
  copy: string;
  link?: { href: string; label: string };
};

export type CommercialPage = {
  slug: string;
  label: string;
  title: string;
  heading: string;
  description: string;
  sections: BuyerSection[];
  cta: string;
  intent?: "sample";
};

// Public guides describe buyer decisions and ask for project-specific confirmation.
export const commercialPages: CommercialPage[] = [
  {
    slug: "private-label-leather-wallets",
    label: "Private label",
    title: "Private-Label Leather Wallets | Branding & Bulk Orders | IndoWoven",
    heading: "Private-label leather wallets for your brand",
    description:
      "Start with one of IndoWoven’s five bifold designs. Specify branding, leather and packaging, then agree a sample and a bulk quote.",
    cta: "Request a private-label quote",
    sections: [
      {
        heading: "Choose a base wallet",
        copy: "Select a model by closed dimensions, card slots and the notes it needs to hold. A slim four-slot wallet suits a different shelf position from an organizer with a window or divided bill compartment. Share your target price range and quantities per model and colour.",
        link: { href: "/products", label: "Compare the five bifold models" },
      },
      {
        heading: "Specify how the wallet carries your brand",
        copy: "Send the logo artwork, finished size and proposed position, such as the inside card panel or lower front corner. Include leather and stitching references and decide which details should match across colourways. Ask for the brand mark on the intended leather in the sample.",
        link: {
          href: "/customization",
          label: "Prepare logo and colour details",
        },
      },
      {
        heading: "Approve the sample and packaging",
        copy: "Check the wallet with cards and notes inserted. Record which sample each SKU should match, including the shade, edge finish and logo position. Confirm whether pieces need individual retail boxes, sleeve labels or bulk packing.",
        link: {
          href: "/sampling",
          label: "Review sample approval checkpoints",
        },
      },
    ],
  },
  {
    slug: "custom-leather-wallet-manufacturer",
    label: "Custom development",
    title: "Custom Leather Wallet Manufacturing Partner | IndoWoven India",
    heading: "Custom leather wallet development from your brief",
    description:
      "Bring a wallet drawing, reference or tech pack. Define the construction and tolerances, review a prototype and confirm a production specification.",
    cta: "Send your custom wallet brief",
    sections: [
      {
        heading: "Start from a drawing or reference",
        copy: "Give closed and open dimensions, the target loaded thickness and the card and note formats the wallet must accept. Mark which features must follow the reference and which can change. Use your own designs or references you have permission to use.",
        link: {
          href: "/resources/wallet-specification",
          label: "Download the wallet specification template",
        },
      },
      {
        heading: "Check construction feasibility",
        copy: "Discuss layers at the fold and card-slot edges, the lining, reinforcement and any divider or window. Placement can change whether a slot is easy to access when the wallet is full. Agree measurement points and which dimensions need tolerances before committing to a sample.",
        link: {
          href: "/manufacturing",
          label: "See the brief-to-bulk decision points",
        },
      },
      {
        heading: "Freeze revisions after approval",
        copy: "Track changes by version. A change in leather thickness, pattern or logo position can affect fit, tooling and the bulk quote. Once the sample is approved, record precisely which version and measurements production should follow.",
        link: { href: "/sampling", label: "Plan a prototype review" },
      },
    ],
  },
  {
    slug: "wholesale-leather-wallets",
    label: "Wholesale",
    title: "Wholesale Leather Wallets & Bulk Bifolds | IndoWoven",
    heading: "Wholesale leather wallets for bulk assortments",
    description:
      "Build a wholesale bifold order by model, colour and quantity. Ask about SKU minimums, retail packing and repeat-order specifications.",
    cta: "Request a wholesale quote",
    sections: [
      {
        heading: "Build an assortment by SKU",
        copy: "Separate the total order from the quantity for each model and colour. List any core and trial colours separately so the quote can identify each minimum and whether different variants can share a run.",
        link: { href: "/products", label: "Browse the bifold assortment" },
      },
      {
        heading: "Compare quotes on the same basis",
        copy: "Ask the supplier to itemize model, leather, branding, packaging, quantity, tooling and freight responsibilities. Specify how goods should be packed for your warehouse or store. A lower unit price on a different packing or delivery basis is hard to compare.",
        link: {
          href: "/packaging",
          label: "Specify retail and transit packing",
        },
      },
      {
        heading: "Prepare the reorder reference",
        copy: "Retain the approved wallet, colour standard and label artwork revision for each SKU. When reordering, confirm material availability and any changes in shade, packaging or timing before accepting a new quote.",
        link: {
          href: "/quality-control",
          label: "Agree how to compare order batches",
        },
      },
    ],
  },
  {
    slug: "manufacturing",
    label: "Manufacturing",
    title: "Leather Wallet Manufacturing & Production Planning | IndoWoven",
    heading: "Plan leather wallet production with a supply partner",
    description:
      "See what to agree from wallet brief to bulk production, including fit, approval, packing and pre-dispatch checks.",
    cta: "Discuss your production brief",
    sections: [
      {
        heading: "Agree roles and scope",
        copy: "IndoWoven is the sourcing and export supply contact for your wallet brief. Ask the team to confirm production responsibilities, proposed manufacturing arrangements and commercial terms for your specific order.",
      },
      {
        heading: "Review the steps that affect the wallet",
        copy: "A typical leather wallet involves pattern layout, cutting, thinning selected overlaps, stitching, edge finishing and assembly. Use the prototype to test the stack of layers at the fold and slot openings. Document tolerances before the steps become production instructions.",
        link: {
          href: "/custom-leather-wallet-manufacturer",
          label: "Define a custom construction brief",
        },
      },
      {
        heading: "Approve the production requirements",
        copy: "Record the sample revision, approved materials and packaging. Agree how changes will be approved, which checks will be done before dispatch, and who provides each shipping document for the proposed destination.",
        link: {
          href: "/quality-control",
          label: "Prepare buyer inspection criteria",
        },
      },
    ],
  },
  {
    slug: "customization",
    label: "Customization",
    title: "Leather Wallet Customization | Logo, Colour & Layout | IndoWoven",
    heading: "Specify your wallet branding and customization",
    description:
      "Prepare artwork, logo position, colour references, stitching and interior layout requirements for a private-label wallet sample.",
    cta: "Discuss wallet customization",
    sections: [
      {
        heading: "Provide logo artwork and placement",
        copy: "Send a vector logo if available, the mark’s width and height, and its distance from nearby seams or edges. Ask which marking methods are suitable for the chosen leather. Approve the result on a swatch or sample under normal viewing light.",
      },
      {
        heading: "Make colour and stitch choices measurable",
        copy: "Use a physical leather or stitch swatch where possible. If you supply screen colours, discuss how to translate them into a material reference. Specify stitch colour, the intended contrast and where a mismatch matters most.",
        link: { href: "/materials", label: "Prepare a leather specification" },
      },
      {
        heading: "Confirm the layout with real contents",
        copy: "List the cards, notes and ID sizes the finished wallet must accept. Check pocket access and the loaded thickness on the sample, especially if changing slot count, lining or the height of a bill pocket.",
        link: {
          href: "/sampling",
          label: "Review the sample with cards and notes",
        },
      },
    ],
  },
  {
    slug: "quality-control",
    label: "Quality control",
    title: "Leather Wallet Quality Checks for Bulk Orders | IndoWoven",
    heading: "Agree leather wallet quality checks before bulk production",
    description:
      "Turn your approved wallet sample into measurable inspection criteria for construction, fit, branding and packing.",
    cta: "Discuss inspection requirements",
    sections: [
      {
        heading: "Use a reference sample and agreed tolerances",
        copy: "Identify the approved sample by model, colour and revision. For each dimension, record the measurement points, how the wallet is loaded and the permitted range. Distinguish leather variation that was accepted in sampling from defects that require correction.",
      },
      {
        heading: "Test appearance and function",
        copy: "Compare shade, grain and logo placement under consistent light. Look for skipped stitches, lifting edges and wear around folding areas. Use agreed cards and notes to check access and fit. Record the model, colour and affected quantity for each finding.",
      },
      {
        heading: "Agree how findings are handled",
        copy: "Decide which units and cartons will be opened, when photos are required, and what triggers rework, reinspection or buyer sign-off. Include label, carton quantity and packaging damage checks before release.",
        link: {
          href: "/resources/quality-inspection",
          label: "Download a buyer inspection checklist",
        },
      },
    ],
  },
  {
    slug: "sampling",
    label: "Sampling",
    title: "Leather Wallet Samples & Approval Checklist | IndoWoven",
    heading: "Request and approve a leather wallet sample",
    description:
      "Agree the purpose, revision and approval checks for a wallet sample before you place a bulk order.",
    cta: "Request a sample",
    intent: "sample",
    sections: [
      {
        heading: "Define the sample’s purpose",
        copy: "Tell the team whether you need a reference design, a prototype for fit, or a sample to approve the production specification. Share the wallet model or drawing, the target materials and the destination. Confirm cost, delivery and what the sample will cover before ordering.",
      },
      {
        heading: "Check fit and finish in use",
        copy: "Measure closed and open dimensions at agreed points, then load the intended cards, notes and ID. Check slot access, lining, stitches and edge finish. Compare leather shade, logo position and impression with the approved reference. Check unit labels and fit in the packaging.",
        link: {
          href: "/resources/sample-approval",
          label: "Download a sample approval sheet",
        },
      },
      {
        heading: "Record exactly what was approved",
        copy: "Give feedback against a sample ID and photo. List required changes separately from accepted variation, and ask whether changes need another sample or change the quote. Keep one signed-off reference and a dated change log. Before bulk dispatch, compare selected units against that same revision and document differences in dimensions, shade, function and packing.",
        link: {
          href: "/quality-control",
          label: "Carry approvals into inspection",
        },
      },
      {
        heading: "Agree which checks need testing",
        copy: "Visual and fit checks can reveal differences in the sample. Material identity, durability, colourfastness and chemical compliance may require documented methods or a qualified laboratory. Agree who tests, under which method and acceptance criteria, and which results are needed before approval.",
        link: {
          href: "/resources/quality-inspection",
          label: "Use the bulk inspection checklist",
        },
      },
    ],
  },
  {
    slug: "packaging",
    label: "Packaging",
    title: "Private-Label Wallet Packaging for Bulk Orders | IndoWoven",
    heading: "Specify retail and transit packaging for wallets",
    description:
      "Plan wallet boxes, sleeves, SKU labels and carton quantities. Add your packing and branding needs to the bulk quote.",
    cta: "Request a quote with packing details",
    sections: [
      {
        heading: "Choose what the customer sees",
        copy: "State whether each wallet needs a retail box, sleeve, insert, dust bag or bulk protection. Give internal dimensions, artwork version and the finish you want to approve. Check that the wallet fits without compressing the fold.",
      },
      {
        heading: "Make each SKU easy to receive",
        copy: "Record which barcode, SKU and colour labels belong on the unit pack and outer carton. Confirm whether cartons contain a single SKU or mixed assortments and supply any warehouse label examples.",
        link: {
          href: "/wholesale-leather-wallets",
          label: "Build a wholesale assortment by SKU",
        },
      },
      {
        heading: "Include transit needs in the quotation",
        copy: "Ask about carton count, units per carton and any pack weight or size limits. Confirm destination, label requirements and the division of shipping responsibilities before booking. Check packing with the approved sample during inspection.",
        link: {
          href: "/resources/quality-inspection",
          label: "Add packing checks to the inspection sheet",
        },
      },
    ],
  },
];
