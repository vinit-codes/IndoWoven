import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandingBriefLink } from "./buyer-actions";
import { Plate, VisualLink } from "./editorial-visuals";
import {
  brandingMethods,
  logoPositions,
  resourceCover,
  visualGuide,
  type GuideImage,
} from "../lib/visual-guide";
import { walletInteriors } from "../lib/wallet-visuals";
import { collectionImage } from "../lib/wallets";
import { briefPath } from "../lib/manufacturing-brief";

export const commercialArt: Record<
  string,
  { image: GuideImage; caption: string }
> = {
  "private-label-leather-wallets": {
    image: walletInteriors.d1,
    caption: "D1 interior · AI-generated design reference",
  },
  "custom-leather-wallet-manufacturer": {
    image: visualGuide.thickness,
    caption: "Illustration of the layers to specify at the fold.",
  },
  "wholesale-leather-wallets": {
    image: collectionImage,
    caption: "Bifold collection · AI-generated design reference",
  },
  manufacturing: {
    image: visualGuide.supplier,
    caption: "Project handoff model.",
  },
  customization: {
    image: visualGuide.deboss,
    caption: "Illustrated blind deboss with a recessed mark.",
  },
  "quality-control": {
    image: visualGuide.productionReference,
    caption: "Illustration of a reference wallet and approval check.",
  },
  sampling: {
    image: visualGuide.anatomy,
    caption: "Use a physical sample to confirm the illustrated features.",
  },
  packaging: {
    image: visualGuide.packaging,
    caption: "Illustrative pack styles. Confirm what can be quoted.",
  },
};

const choose = {
  title: "Choose the wallet",
  details: "Start with a model or a drawing and specify what it must carry.",
  href: "/products",
  image: visualGuide.designOptions,
};
const material = {
  title: "Confirm material and construction",
  details: "Agree swatches, layers, fold position and thickness limits.",
  href: "/materials",
  image: visualGuide.thickness,
};
const brand = {
  title: "Choose the brand details",
  details: "Submit artwork, placement and a packing direction.",
  href: "/customization",
  image: visualGuide.deboss,
};
const brief = {
  title: "Prepare the brief",
  details: "Record requirements, quantities, destination and open decisions.",
  href: briefPath,
  image: resourceCover("rfq-checklist"),
};
const sample = {
  title: "Approve the sample",
  details:
    "Check the intended contents, logo, finish and pack on the named revision.",
  href: "/resources/sample-approval",
  image: visualGuide.anatomy,
};
const inspect = {
  title: "Agree production and inspection",
  details:
    "Freeze the build and confirm checks, corrections and shipment responsibilities.",
  href: "/resources/quality-inspection",
  image: visualGuide.inspection,
};

const sequences = {
  manufacturing: {
    title: "Six decisions from design to production",
    steps: [choose, material, brand, brief, sample, inspect],
  },
  "private-label-leather-wallets": {
    title: "Start with a model and make it yours",
    steps: [choose, brand, sample, inspect],
  },
  "custom-leather-wallet-manufacturer": {
    title: "From reference to a confirmed build",
    steps: [brief, material, sample],
  },
  sampling: {
    title: "Approve the version that will go to bulk",
    steps: [
      {
        title: "Match the intended contents",
        details: "Load cards, cash and IDs and measure at agreed points.",
        href: "/resources/sample-approval",
        image: visualGuide.inspection,
      },
      {
        title: "Check finish and mark",
        details: "Match shade, stitch and logo size to your reference.",
        href: "/materials",
        image: visualGuide.workmanshipChecks,
      },
      {
        title: "Record changes and evidence",
        details: "Sign off a named revision and agree how to check it in bulk.",
        href: "/resources/quality-inspection",
        image: visualGuide.productionReference,
      },
    ],
  },
  "quality-control": {
    title: "Check the wallet against the signed-off sample",
    wideArtwork: true,
    steps: [
      {
        title: "Fit and dimensions",
        details: "Load the intended contents and record agreed measurements.",
        href: "/resources/quality-inspection",
        image: visualGuide.inspection,
      },
      {
        title: "Stitches, edge and logo",
        details:
          "Compare workmanship and placement with the retained reference.",
        href: "/customization",
        image: visualGuide.workmanshipChecks,
      },
      {
        title: "Packing and final checks",
        details:
          "Verify labels, assortment and pack condition. Agree any formal tests separately.",
        href: "/packaging",
        image: visualGuide.packaging,
      },
    ],
  },
} as const;

function ProcessStrip({
  title,
  steps,
  wideArtwork = false,
}: {
  title: string;
  wideArtwork?: boolean;
  steps: readonly {
    title: string;
    details: string;
    href: string;
    image: GuideImage;
  }[];
}) {
  return (
    <section className="container-custom section-rule">
      <h2 className="font-serif text-3xl text-eco-green-900 sm:text-4xl">
        {title}
      </h2>
      <ol className="mt-5 grid gap-x-5 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step, index) => (
          <li className="border-b border-eco-brown-200 pb-3" key={step.title}>
            <Link
              className={wideArtwork ? "block" : "grid grid-cols-[96px_1fr] gap-3 sm:block"}
              href={step.href}
            >
              <Plate
                image={step.image}
                sizes={wideArtwork
                  ? "(min-width: 1024px) 380px, (min-width: 640px) 44vw, calc(100vw - 32px)"
                  : "(min-width: 1024px) 380px, (min-width: 640px) 44vw, 96px"}
              />
              <div className={wideArtwork ? "mt-3" : "sm:mt-3"}>
                <p className="text-xs font-semibold text-eco-brown-700">
                  Step {index + 1}
                </p>
                <h3 className="mt-1 font-serif text-xl leading-tight text-eco-green-900">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-eco-brown-800">
                  {step.details}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

function BrandingGuide() {
  return (
    <>
      <section
        id="branding"
        className="container-custom section-rule scroll-mt-24"
      >
        <h2 className="font-serif text-3xl text-eco-green-900 sm:text-5xl">
          See how a logo changes the surface
        </h2>
        <p className="mt-2 text-sm text-eco-brown-800">
          Illustrated methods for discussion. Confirm availability and
          suitability on your chosen leather.
        </p>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6">
          {brandingMethods.map(({ label, visual, description }) => (
            <article key={label}>
              <Plate image={visual} sizes="(min-width: 1024px) 385px, 45vw" />
              <h3 className="mt-2 font-serif text-xl text-eco-green-900 sm:text-2xl">
                {label}
              </h3>
              <p className="mt-1 text-sm text-eco-brown-800">{description}</p>
              <BrandingBriefLink method={label} />
            </article>
          ))}
        </div>
        <div className="mt-6 grid items-center gap-4 border-t border-eco-brown-200 pt-6 md:grid-cols-2">
          <Plate
            image={visualGuide.placement}
            caption="Example positions. Leave clearance at the edge, fold and pockets."
          />
          <div>
            <h3 className="font-serif text-3xl text-eco-green-900">
              Place your mark
            </h3>
            <ol className="mt-3 list-inside list-decimal space-y-2 text-sm text-eco-brown-800">
              {logoPositions.map((position) => (
                <li key={position}>{position}</li>
              ))}
            </ol>
            <p className="mt-3 text-sm text-eco-brown-800">
              Give artwork size and distances from nearby seams at the sample
              stage.
            </p>
            <Link className="btn-primary mt-4 gap-2" href={briefPath}>
              Choose branding in the brief{" "}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <section className="container-custom section-rule">
        <h2 className="font-serif text-3xl text-eco-green-900">
          Finish and pack the design
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3">
          <VisualLink
            href="/materials"
            title="Colour and lining"
            image={visualGuide.variation}
            description="Keep swatches for the exterior, lining and thread."
          />
          <VisualLink
            href="/quality-control"
            title="Stitch and edge finish"
            image={visualGuide.workmanshipChecks}
            description="Check the fold and seam against the approved sample."
          />
          <VisualLink
            href="/packaging"
            title="Packaging styles"
            image={visualGuide.packaging}
            description="Compare a box and sleeve for fit and label space."
          />
        </div>
      </section>
    </>
  );
}

export default function CommercialVisuals({ slug }: { slug: string }) {
  const sequence = sequences[slug as keyof typeof sequences];
  if (slug === "customization") return <BrandingGuide />;
  if (sequence) return <ProcessStrip {...sequence} />;
  if (slug === "wholesale-leather-wallets")
    return (
      <section className="container-custom section-rule">
        <h2 className="font-serif text-3xl text-eco-green-900">
          Build an assortment by role
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3">
          <VisualLink
            href="/products/d1"
            title="Compact everyday"
            image={walletInteriors.d1}
            description="D1 four-slot design reference."
          />
          <VisualLink
            href="/products/d3"
            title="Classic core"
            image={walletInteriors.d3}
            description="D3 six-slot design reference."
          />
          <VisualLink
            href="/products/d4"
            title="Organizer"
            image={walletInteriors.d4}
            description="D4 design reference for an ID-window layout."
          />
        </div>
        <p className="mt-3 text-xs text-eco-brown-800">
          AI-generated design references.
        </p>
      </section>
    );
  return null;
}
