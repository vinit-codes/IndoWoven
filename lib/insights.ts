import { collectionImage, type WalletImage } from "./wallets";

type ArticleBody = {
  slug: string;
  title: string;
  description: string;
  category: string;
  hero?: WalletImage;
  sections: {
    title: string;
    paragraphs: string[];
    table?: { caption: string; headers: string[]; rows: string[][] };
    figure?: { caption: string; rows: string[] };
  }[];
  faqs?: { question: string; answer: string }[];
  action?: { href: string; label: string };
  links: { href: string; label: string }[];
  sources?: { href: string; label: string }[];
};

type Insight = ArticleBody &
  (
    | { status: "draft" }
    | {
        status: "published";
        author: string;
        reviewer?: string;
        publishedAt?: string;
        updatedAt?: string;
      }
  );

type PublishedInsight = Extract<Insight, { status: "published" }>;

const insights: Insight[] = [
  {
    status: "published",
    slug: "bifold-vs-trifold-wallets",
    title: "Bifold vs Trifold Wallets: Which Should Your Brand Launch?",
    description:
      "Compare one-fold and two-fold wallet designs for loaded thickness, card access, capacity and the demands of a first collection.",
    category: "Wallet designs",
    author: "IndoWoven",
    sections: [
      {
        title: "How each wallet folds",
        paragraphs: [
          "A bifold has a single fold that brings two panels together. A trifold has two folds and three panels. The third panel creates another surface for pockets or a window, although capacity depends on the pattern, slot layout and intended load.",
          "For a first range, compare loaded dimensions and access before committing to an extra panel. A bifold is a practical starting reference if the slot count meets the brief. Consider a trifold when a third panel solves a specific storage or privacy need.",
        ],
        figure: {
          caption:
            "Simplified panel layouts. The actual pocket pattern varies by wallet design.",
          rows: [
            "Bifold: panel 1 | fold | panel 2",
            "Trifold: panel 1 | fold | panel 2 | fold | panel 3",
          ],
        },
        table: {
          caption: "Construction tradeoffs for an initial assortment",
          headers: ["Buyer decision", "Bifold", "Trifold"],
          rows: [
            [
              "Fold and stack",
              "One fold and two panels",
              "Two folds with more panel overlap",
            ],
            [
              "Access",
              "One opening exposes most of the interior",
              "Some pockets can sit on an inner folded panel",
            ],
            [
              "Capacity",
              "Depends on slot pattern and layers",
              "An extra panel can hold more slots or a window, subject to the build",
            ],
            [
              "Confirm before quoting",
              "Working card count, note fit and empty versus loaded thickness",
              "The same checks plus folded overlap, seam stack and access to the center panel",
            ],
          ],
        },
      },
      {
        title: "Use the same contents in both samples",
        paragraphs: [
          "List the cards, IDs and paper notes that the target buyer is likely to carry. Load the same contents into each sample. Measure closed thickness at the fold and thickest edge. Try removing the card you’ll use most and check whether notes catch a seam or require an extra fold.",
          "Add the agreed contents and measurement points to the specification. If one prototype only fits because pockets are stretched or the wallet cannot close as intended, flag the layout for revision before you compare prices.",
        ],
      },
      {
        title: "Give each launch model a distinct role",
        paragraphs: [
          "A compact daily model and a roomier organizer give buyers two clear reasons to choose. For example, compare the four-slot D1 reference with the six-slot D3 or the D4 organizer reference before adding a new construction. These references help compare ideas. Confirm actual fit and construction with samples.",
          "Write one sentence explaining whom each model serves. If two models solve the same use case, ask for one sample with alternate slot or logo options before deciding whether both need an order. If you want to explore a trifold, submit it as a custom reference and ask the supplier to confirm feasibility.",
        ],
      },
    ],
    links: [
      {
        href: "/products",
        label: "Explore IndoWoven’s five bifold designs",
      },
      {
        href: "/products/compare",
        label: "Compare D1–D5 construction and capacity",
      },
      {
        href: "/resources/wallet-specification",
        label: "Record fit in the technical specification worksheet",
      },
    ],
    sources: [
      {
        href: "https://www.leatherology.com/pages/wallet-guide",
        label:
          "Leatherology wallet guide, examples of bifold and trifold constructions",
      },
    ],
    action: {
      href: "/tools/wallet-spec-builder",
      label: "Draft your first wallet specification",
    },
    faqs: [
      {
        question: "Is a trifold always thicker?",
        answer:
          "An extra panel can add overlap, but the actual loaded thickness depends on leather, lining, stitching, pocket layers and contents. Measure the proposed samples with the same load.",
      },
    ],
  },
  {
    status: "published",
    slug: "source-private-label-leather-wallets-india",
    title: "How to Choose a Leather Wallet Manufacturer in India",
    description:
      "Use a consistent brief, supplier checks and a sample decision to evaluate leather wallet manufacturers and supply partners in India.",
    category: "Sourcing",
    author: "IndoWoven",
    sections: [
      {
        title: "Choose by production fit and evidence",
        paragraphs: [
          "Start with a written brief. Ask each supplier to identify which requirements it can quote, which it needs to sample and which it would change. Establish who makes the physical product and who owns communication, quality decisions and export handoff. Ask who will hold the approved sample and inspection record.",
          "The Council for Leather Exports is an industry resource for starting your research. Verify the entity and its role independently. Ask for relevant work it has permission to show, with enough detail to distinguish material swatches, prototypes and production examples.",
        ],
      },
      {
        title: "Make first-order quotations comparable",
        paragraphs: [
          "Send the same target dimensions, card and cash requirements, leather and acceptable alternatives, artwork position and quantities per colour. Supply destination and packing expectations. Ask suppliers to separate sample and tooling costs from the unit price and to state the MOQ basis, currency, quote validity and delivery scope.",
          "If a minimum is higher than planned, ask which constraint drives it. A finish, logo tool, retail box or colour split may change the economics differently from a change to the wallet itself. Ask for two written options on comparable terms before changing the range.",
        ],
        table: {
          caption: "What to compare in each supplier response",
          headers: ["Decision", "Evidence to request"],
          rows: [
            [
              "Construction fit",
              "Reference sample, drawing markup, or explanation of changes needed",
            ],
            [
              "First order",
              "Minimum per model and colour, sampling and tooling costs, and what the unit quote covers",
            ],
            [
              "Accountability",
              "Who manufactures, approves changes, inspects and manages the shipment handoff",
            ],
          ],
        },
      },
      {
        title: "Make sample approval an order decision",
        paragraphs: [
          "Set the approved revision, tolerances and intended contents before ordering bulk. Compare colour in consistent light, measure at agreed points and review the logo impression and pack on the complete sample. Ask for the process for recording substitutions and resolving differences found before dispatch.",
          "For international orders, ask the supplier and your own freight or customs adviser which documents you need and who completes them for the specific shipment. Use the written quote and approved sample as references when authorizing the order.",
        ],
      },
    ],
    links: [
      {
        href: "/manufacturing",
        label: "Review wallet production planning and handoff",
      },
      {
        href: "/resources/rfq-checklist",
        label: "Download the RFQ template for comparable quotes",
      },
      {
        href: "/products",
        label: "Review the reference bifold collection",
      },
    ],
    sources: [
      {
        href: "https://leatherindia.org/",
        label: "Council for Leather Exports, industry information",
      },
    ],
    action: {
      href: "/tools/wallet-spec-builder",
      label: "Prepare a brief to send suppliers",
    },
  },
  {
    status: "draft",
    slug: "leather-wallet-moq-guide",
    title: "Leather Wallet MOQ: What Determines Your Minimum Order?",
    description:
      "Ask how leather, colour runs, logo tools and packaging influence minimum order quantities for private-label wallets.",
    category: "Commercial planning",
    sections: [
      {
        title: "Ask which unit the minimum applies to",
        paragraphs: [
          "A quote can set a minimum for the whole order, a specific model, every colour or each retail SKU. If you want three colours, show your preferred allocation next to the total. Ask whether the construction stays the same between colours and which costs or material minimums apply to each.",
          "For an assortment, list the SKUs that must launch together and identify colours that could move to a later order. This makes it possible to consider a smaller initial assortment without changing your intended retail positioning.",
        ],
      },
      {
        title: "Separate setup decisions from quantities",
        paragraphs: [
          "Leather suppliers, hardware and branded packaging can each have their own batch sizes. A new logo tool, special leather finish or unique box can affect a small run in a different way from ordering more units in an already approved configuration. Ask which decision is driving the largest minimum.",
          "When comparing quotes, write down the material, colour, logo method and packaging for each option. Ask what changes if you keep the leather and simplify the box, or keep the packaging and consolidate production into fewer colours.",
        ],
      },
      {
        title: "Keep sampling and repeat orders separate",
        paragraphs: [
          "A prototype order establishes fit and finish. Ask separately for sample costs, bulk minimums after approval, and any minimum for a repeat order using the same materials and artwork. If you need staggered delivery, ask how that affects packing, storage or pricing before comparing it with a single shipment.",
        ],
      },
    ],
    links: [
      {
        href: "/wholesale-leather-wallets",
        label: "Plan wholesale quantities",
      },
      { href: "/sampling", label: "Review the sample process" },
      { href: "/products", label: "Pick a bifold model to quote" },
    ],
  },
  {
    status: "draft",
    slug: "custom-leather-wallet-manufacturing-process",
    title: "Custom Leather Wallet Manufacturing: From Brief to Bulk Production",
    description:
      "Define a custom wallet, approve a prototype and hand over a versioned production specification.",
    category: "Development",
    sections: [
      {
        title: "Turn the brief into a measurable pattern",
        paragraphs: [
          "Sketch the fold, card slots, bill sections and any divider, ID window or hardware. Record closed and open measurements separately. List the actual cards and notes that need to fit. Decide which parts of the layout are fixed, and give the supplier room to propose adjustments where layers build up.",
          "At feasibility review, ask whether the exterior leather, lining and reinforcement can meet your intended thickness. Agree how to measure thickness at the fold and edges and how the wallet will be loaded for the check.",
        ],
      },
      {
        title: "Use revisions to solve concrete issues",
        paragraphs: [
          "Keep the first prototype attached to the drawing revision. For changes, write an instruction that can be checked, such as increasing the clearance at a pocket opening, and provide a photo or measurement. Changing the leather or moving a seam can affect more than the part being revised.",
          "Approve the final pattern, materials, thread, edge treatment, logo artwork and packing together. Check who will approve any later substitutions and whether they require another sample.",
        ],
      },
      {
        title: "Verify the bulk order against the approved build",
        paragraphs: [
          "For production planning, discuss how cutting, thinning overlapping leather, stitching, assembly, edge finishing and packing will be sequenced. Confirm which party checks dimensions and fit, when the buyer sees the report and what happens if some units need correction. Keep the inspector’s sample identifier and the purchase order revision consistent.",
        ],
      },
    ],
    links: [
      {
        href: "/custom-leather-wallet-manufacturer",
        label: "Send a custom development brief",
      },
      {
        href: "/resources/wallet-specification",
        label: "Use the wallet build template",
      },
      { href: "/products", label: "Review baseline constructions" },
    ],
  },
  {
    status: "draft",
    slug: "leather-wallet-rfq-checklist",
    title: "What Should Be Included in a Leather Wallet RFQ?",
    description:
      "Write a buyer-ready RFQ with construction, artwork, order quantities, packing, sample and delivery details.",
    category: "Sourcing",
    sections: [
      {
        title: "Add the information that changes the quote",
        paragraphs: [
          "Include the wallet model or drawings and list dimensions, slots, lining, hardware, material and preferred finish. Attach a colour reference for exterior and stitching and identify the logo method and position you want to evaluate. State whether you will consider comparable material options.",
          "Give quantity per SKU and any order tiers you want priced. Specify individual packaging, inserts, barcodes and mixed-carton rules. If you have separate delivery dates or destinations, show them by order line.",
        ],
      },
      {
        title: "Set the format for comparable quote replies",
        paragraphs: [
          "Ask suppliers to show sample and tooling costs alongside the bulk unit quote and identify which packaging is included. Have them state the quantity basis, currency, quote validity, payment expectations, dispatch timing and named delivery terms under discussion. Flag any requirements that are pending confirmation.",
          "For a sample request, provide the intended test contents and what you need to approve. If you require an inspection report or particular documentation, identify its scope up front and agree who is responsible for supplying it.",
        ],
      },
      {
        title: "Send a clean brief",
        paragraphs: [
          "Label documents with a revision and keep them in one list. Replace design feedback scattered across messages with a single current specification. Where a decision is open, ask the supplier to set out options separately so you can see how each changes the quote.",
        ],
      },
    ],
    links: [
      {
        href: "/wholesale-leather-wallets",
        label: "Compare bulk order options",
      },
      { href: "/resources/rfq-checklist", label: "Download the RFQ checklist" },
      { href: "/products", label: "Find the model ID for your brief" },
    ],
  },
  {
    status: "published",
    slug: "full-grain-vs-top-grain-leather-wallets",
    title: "Full-Grain vs Top-Grain Leather for Wallet Manufacturing",
    description:
      "Understand grain surface, hide layer and finish so you can specify leather and approve a finished wallet sample.",
    category: "Leather and materials",
    author: "IndoWoven",
    sections: [
      {
        title: "Ask what each leather term tells you",
        paragraphs: [
          "Full-grain leather retains its original grain surface. Top-grain commonly points to the outer layer of the hide. Supplier usage can include buffed or corrected surfaces, so get a written description of both layer and treatment. Corrected grain describes a surface that was partly removed mechanically and then finished.",
          "Tannage, hide type, surface finish and flexibility are separate decisions. Genuine leather alone gives too little information to decide what the outer body, pockets or lining should use.",
        ],
        table: {
          caption: "What to confirm when a quote names the leather",
          headers: ["Term in a quote", "Next question"],
          rows: [
            [
              "Full-grain",
              "Which markings and colour variations can be expected in this finish?",
            ],
            [
              "Top-grain",
              "Was the grain buffed or corrected, and is the texture embossed?",
            ],
            [
              "Vegetable-tanned",
              "What finish and range of thicknesses are proposed for each panel?",
            ],
            [
              "Split leather",
              "Which hide layer, coating and wallet component does the line item describe?",
            ],
          ],
        },
      },
      {
        title: "Compare the leather in a finished wallet",
        paragraphs: [
          "Order swatches to compare colour and handle, then test the material in a complete sample. Review the fold and overlapping layers with the intended cards and notes inserted. Ask about thickness by component, not only the external panel.",
          "Check logo definition and edge appearance in the chosen colour. For a range that depends on natural texture, approve representative swatches and the permitted range. For a closely matched assortment, agree the lighting and how finished pieces will be compared.",
        ],
      },
      {
        title: "Write a specification a supplier can quote",
        paragraphs: [
          "Include the hide layer and proposed tannage or finish, the colour reference, thickness range, lining and any reinforcement. Record a material or finish as a preference when you can accept alternatives. Ask for the methods or reports required for any formal durability or compliance claim.",
          "If you are undecided, describe the finished effect you want and ask for comparable alternatives on the intended wallet layout. Physical evaluation matters because swatch feel and finished wallet behavior can differ.",
        ],
      },
    ],
    links: [
      {
        href: "/materials",
        label: "Compare leather types and select a material preference",
      },
      {
        href: "/resources/sample-approval",
        label: "Check a finished wallet sample",
      },
      {
        href: "/products",
        label: "See which materials the model references mention",
      },
    ],
    sources: [
      {
        href: "https://www.leatherworkinggroup.com/learn-more/features/74-essential-leather-industry-terms/",
        label: "Leather Working Group glossary",
      },
      {
        href: "https://www.leatherworkinggroup.com/fileadmin/uploads/lwg/LN_Guide_to_Modern_Leather_Making__Concise.pdf#page=26",
        label: "Modern Cow Leather Processing, types of leather",
      },
    ],
    action: {
      href: "/materials",
      label: "Choose a material preference for your brief",
    },
  },
  {
    status: "published",
    slug: "leather-wallet-sample-approval-checklist",
    title: "How to Approve a Leather Wallet Sample Before Bulk Production",
    description:
      "Review a wallet sample’s fit, leather, branding and packaging, then identify the approved version and the agreed checks for bulk production.",
    category: "Sampling and quality control",
    author: "IndoWoven",
    sections: [
      {
        title: "Identify which build the sample represents",
        paragraphs: [
          "A wallet can be approved once the intended construction, material and finish have passed the checks agreed for that stage, with open issues assigned for correction or testing. Record the model/SKU, sample ID, drawing revision, leather reference, artwork version and packaging revision.",
          "Ask which components match the planned bulk build and record substitutions. An early prototype may be appropriate for evaluating dimensions. Resolve material, lining, branding and pack differences on the agreed approval sample before freezing the spec.",
        ],
      },
      {
        title: "Check appearance, fit and workmanship",
        paragraphs: [
          "Measure the closed and open size, loaded thickness and functional pocket clearances at agreed points. Load the actual cards, notes and any ID you expect buyers to use. Check insertion, retrieval and closure, plus any divider, window or hardware the brief includes.",
          "Compare shade, texture and consistency with a physical reference under agreed lighting. Look at stitches at stress points, lining alignment, fold edges and the logo impression. Measure logo position relative to two reference edges. Fit the loaded wallet into its unit pack and check label content and location.",
        ],
        table: {
          caption: "Different checks call for different evidence",
          headers: ["Check", "Useful evidence"],
          rows: [
            [
              "Appearance and fit",
              "Reference swatch, marked measurements, loaded trial and comparison photos",
            ],
            [
              "Durability or chemical compliance",
              "Named test method, agreed acceptance criteria and documented results where required",
            ],
            [
              "Material identity",
              "Supplier material specification and supporting declarations or qualified testing as agreed",
            ],
          ],
        },
      },
      {
        title: "Record the decision before the order",
        paragraphs: [
          "Record approved, revise and resubmit, or rejected for the specific sample ID. For changes, state the measurable difference and indicate whether another sample is required. For example, record a logo displacement in millimetres and annotate its intended position on a photo.",
          "Give the supplier and inspector the same approved visual reference and written tolerances. Compare selected units from bulk against that record rather than a general product photograph. Specify how the parties document variation and agree corrective action.",
        ],
      },
    ],
    links: [
      {
        href: "/resources/sample-approval",
        label: "Print the sample approval checklist",
      },
      {
        href: "/resources/quality-inspection",
        label: "Compare the bulk batch against the approved sample",
      },
      {
        href: "/materials",
        label: "Review grain, finish and thickness before approval",
      },
    ],
    sources: [
      {
        href: "https://iultcs.org/iuc-iuf-iup-leather-test-methods-commissions/",
        label: "IULTCS, leather test method commissions",
      },
    ],
    action: {
      href: "/sampling",
      label: "Plan a wallet sample review",
    },
    faqs: [
      {
        question: "Can appearance confirm leather authenticity?",
        answer:
          "Appearance is useful for comparison to an approved specimen. Obtain material specifications, declarations or agreed qualified testing to establish identity or compliance.",
      },
    ],
  },
  {
    status: "draft",
    slug: "leather-wallet-logo-branding-options",
    title: "How Private-Label Wallet Branding Works",
    description:
      "Compare logo methods and approve marking position, artwork and packaging as part of a wallet sample.",
    category: "Branding",
    sections: [
      {
        title: "Put the logo in the wallet specification",
        paragraphs: [
          "Provide vector artwork, mark width and height and a position measured from two edges or seams. For tiny lettering and thin strokes, ask whether the supplier recommends an adapted version of the mark. Identify the smallest size at which it still reads clearly.",
        ],
      },
      {
        title: "Evaluate methods on the intended material",
        paragraphs: [
          "A debossed logo gives a recessed mark and foil adds a transfer effect where the finish and method are compatible. Ask the supplier which options it can quote for your leather, colour and placement. For an attached metal badge, ask how it is secured and whether its thickness interferes with the fold, pockets or pack.",
          "Request test marks on the intended leather or a completed sample to check contrast and repeatability. Agree how far a logo can be off its nominal position and record whether accepted sample marks vary across colours.",
        ],
      },
      {
        title: "Keep wallet and packaging artwork synchronized",
        paragraphs: [
          "Record whether the mark appears on the wallet, retail box, insert or all three. The same artwork may need separate sizes for each location. Specify the finish, artwork version and exact SKU label text for each pack before printing bulk packaging.",
        ],
      },
    ],
    links: [
      {
        href: "/private-label-leather-wallets",
        label: "Explore branded wallets",
      },
      { href: "/customization", label: "Prepare logo placement and artwork" },
      { href: "/products", label: "Compare wallet panels for branding" },
    ],
  },
  {
    status: "draft",
    slug: "leather-wallet-quality-control-checklist",
    title: "Leather Wallet Quality-Control Checklist for Importers",
    description:
      "Agree an inspection reference, check fit and construction and document discrepancies before dispatch.",
    category: "Quality",
    sections: [
      {
        title: "Create an inspection brief before the order",
        paragraphs: [
          "Use the approved wallet and measurement sheet as the reference. Record test contents, quantities by SKU and the packing specification. Agree who selects cartons and units, what counts as a finding and what approval is needed before dispatch. Keep the sampling plan written down.",
        ],
      },
      {
        title: "Look at appearance, dimensions and function",
        paragraphs: [
          "Use consistent lighting to compare colour range, grain and marks. Inspect stitches, edge finish, lining and logo placement. Measure at agreed points and record actual measurements. Test the fit of representative cards, currency and IDs using the stated loading and closure checks.",
          "For each inspected unit, include its order, SKU and carton identifier in any photos or notes. Record the count of inspected units and the count affected. Distinguish findings about one unit from patterns seen across cartons.",
        ],
      },
      {
        title: "Close out findings before dispatch",
        paragraphs: [
          "Check the unit packs, cartons, SKU labels and assortment counts against the purchase specification. Ask for a disposition and responsible contact for each finding, including rework or buyer acceptance where agreed. If changes are made, agree the scope of a recheck and preserve both records.",
        ],
      },
    ],
    links: [
      {
        href: "/wholesale-leather-wallets",
        label: "Plan a bulk wallet assortment",
      },
      {
        href: "/resources/quality-inspection",
        label: "Download a buyer inspection checklist",
      },
      { href: "/products", label: "Open the model specifications" },
    ],
  },
  {
    status: "draft",
    slug: "oem-odm-private-label-wallet-manufacturing",
    title: "OEM vs ODM vs Private Label Leather Wallet Manufacturing",
    description:
      "Choose a sourcing arrangement by design responsibility, changes needed, tooling and ownership.",
    category: "Development",
    sections: [
      {
        title: "Define the arrangement in the brief",
        paragraphs: [
          "A private-label brief often starts with a supplier’s existing model and asks for the buyer’s brand and other agreed changes. An OEM brief commonly comes from the buyer’s design and production specification. An ODM arrangement often asks the supplier to contribute design and development. Suppliers can use these terms differently, so write down responsibility for each deliverable.",
        ],
      },
      {
        title: "Compare the scope of changes and rights",
        paragraphs: [
          "If slot count, open size and construction already fit the range, branding a base model can avoid unnecessary pattern development. A wallet based on a new construction may need drawings and prototype iterations. Ask who supplies those drawings, who can use them later and who owns pattern or logo tooling.",
          "Use written terms for confidentiality, exclusivity and allowed reuse. Keep marks and rights to reference images clear and ask whether any proposed supplier-owned components can carry into future orders under the same terms.",
        ],
      },
      {
        title: "Use a sample approval gate for any model",
        paragraphs: [
          "Whichever arrangement you choose, agree the approved sample, material references, functional checks, tolerated variation and the list of unresolved decisions. Quote the scope of each model on the same basis, especially if comparing an existing design with a purpose-built pattern.",
        ],
      },
    ],
    links: [
      {
        href: "/custom-leather-wallet-manufacturer",
        label: "Discuss a buyer-led development brief",
      },
      {
        href: "/private-label-leather-wallets",
        label: "Start from an existing wallet design",
      },
      { href: "/products", label: "Review the existing base designs" },
    ],
  },
  {
    status: "draft",
    slug: "custom-leather-wallet-cost-factors",
    title: "What Determines the Cost of a Custom Leather Wallet?",
    description:
      "Compare wallet costs using the same material, construction, quantities, packing and delivery basis.",
    category: "Commercial planning",
    sections: [
      {
        title: "Separate components and construction",
        paragraphs: [
          "Leather, lining, reinforcement, hardware and edge finish should each be visible somewhere in the quotation specification. Extra panels can increase material use and assembly steps. When a slim profile and extra storage compete, compare the prototype with the exact contents it needs to hold before selecting a lower-cost proposal.",
        ],
      },
      {
        title: "Identify setup and unit-level costs",
        paragraphs: [
          "Ask whether pattern work, samples, logo tooling, artwork and packaging setup are separate line items or included in the unit price. Compare totals for the same quantities per colour and model. Ask what changes if colours are consolidated or a standard packing option is used.",
          "If looking at several quotes, record whether approved tooling can be reused for a reorder and who owns it. Ask which materials or packaging have supplier minimums that could affect subsequent orders.",
        ],
      },
      {
        title: "Compare the full order basis",
        paragraphs: [
          "Confirm quote currency, validity, packing, quality checks and which party handles freight, insurance and import steps. List the costs your team expects to pay separately to compare the same scope. Confirm which decisions remain open and who can approve them before purchase.",
        ],
      },
    ],
    links: [
      {
        href: "/custom-leather-wallet-manufacturer",
        label: "Request a custom development quote",
      },
      {
        href: "/resources/rfq-checklist",
        label: "Prepare the quotation baseline",
      },
      { href: "/products", label: "Compare construction and storage choices" },
    ],
  },
];

export const publishedInsights = insights.filter(
  (article): article is PublishedInsight => article.status === "published",
);

export function insightImage(article: ArticleBody) {
  return article.hero ?? collectionImage;
}
