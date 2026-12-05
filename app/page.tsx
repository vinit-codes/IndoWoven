import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import JsonLd from "../components/json-ld";
import {
  Plate,
  VisualLink,
  DetailDisclosure,
} from "../components/editorial-visuals";
import { WalletCard } from "../components/wallet-cards";
import {
  collectionImage,
  wallets,
  walletIllustrationNotice,
} from "../lib/wallets";
import { briefPath } from "../lib/manufacturing-brief";
import {
  articleVisual,
  resourceCover,
  visualGuide,
} from "../lib/visual-guide";
import { publishedInsights } from "../lib/insights";
import { absoluteUrl, pageMetadata, siteUrl } from "../lib/site";

export const metadata = pageMetadata(
  "/",
  "Private-Label Leather Wallet Manufacturing Partner in India | IndoWoven",
  "Develop a private-label leather wallet collection with an India-based manufacturing and export supply partner. Compare bifold designs, choose materials and build your sourcing brief.",
);

const journey = [
  {
    title: "Choose your design",
    href: "/products",
    image: visualGuide.designOptions,
    description: "Compare silhouettes and pocket layouts.",
  },
  {
    title: "Choose leather and branding",
    href: "/materials",
    image: visualGuide.leatherAndBranding,
    description: "Specify finish, colour and feel.",
  },
  {
    title: "Build your brief",
    href: briefPath,
    image: visualGuide.anatomy,
    description: "Record requirements and open decisions.",
  },
  {
    title: "Confirm your quote and sample",
    href: "/sampling",
    image: visualGuide.quoteAndSample,
    description: "Review fit, finish and commercial terms.",
  },
  {
    title: "Approve the production reference",
    href: "/quality-control",
    image: visualGuide.productionReference,
    description: "Agree checks against the approved build.",
  },
] as const;

const decisions = [
  {
    href: "/products/compare",
    title: "Compare designs",
    image: visualGuide.compareConstructions,
    description: "Decide what each wallet adds to your collection.",
  },
  {
    href: "/materials",
    title: "Understand leather",
    image: visualGuide.variation,
    description: "See what grain, finish and thickness describe.",
  },
  {
    href: "/customization",
    title: "Make it your brand",
    image: visualGuide.deboss,
    description: "Choose a logo position, mark and packaging direction.",
  },
  {
    href: briefPath,
    title: "Prepare your brief",
    image: resourceCover("wallet-specification"),
    description: "Turn your choices into an enquiry a supplier can quote.",
  },
  {
    href: "/sampling",
    title: "Review a sample",
    image: visualGuide.inspection,
    description: "Check the details that need to match in bulk.",
  },
  {
    href: "/insights",
    title: "Explore buyer guides",
    image: visualGuide.supplier,
    description: "Make an informed choice before discussing production.",
  },
] as const;

export default function Home() {
  const foldGuide = publishedInsights.find(
    (article) => article.slug === "bifold-vs-trifold-wallets",
  );
  const leatherGuide = publishedInsights.find(
    (article) => article.slug === "full-grain-vs-top-grain-leather-wallets",
  );
  const leatherArt = articleVisual("full-grain-vs-top-grain-leather-wallets");
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "IndoWoven",
          url: siteUrl.href,
          publisher: { "@id": absoluteUrl("/#organization") },
        }}
      />
      <section className="container-custom grid items-center gap-5 py-5 sm:gap-8 md:py-10 lg:grid-cols-[.89fr_1.11fr] lg:gap-14 lg:py-14">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.14em] text-eco-brown-700">
            B2B manufacturing and export supply · India
          </p>
          <h1 className="mt-3 max-w-2xl font-serif text-[clamp(2.55rem,5.25vw,4.8rem)] leading-[.97] tracking-[-.025em] text-eco-green-900">
            Private-label leather wallet manufacturing
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-eco-brown-800 md:text-lg">
            Build a wallet collection with an India-based manufacturing partner.
            Start with an existing design or bring your own brief.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 sm:gap-3">
            <Link href="/products" className="btn-primary gap-2">
              Explore wallet designs <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href={briefPath} className="btn-secondary">
              Build a manufacturing brief
            </Link>
          </div>
        </div>
        <figure className="order-first lg:order-none">
          <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-[#ece5d8] lg:aspect-[4/3]">
            <Image
              src={collectionImage.src}
              alt={collectionImage.alt}
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1280px) 680px, (min-width: 1024px) 55vw, calc(100vw - 32px)"
            />
          </div>
          <figcaption className="mt-2 text-xs text-eco-brown-800">
            IndoWoven · Private-Label Bifold Leather Wallet Collection
          </figcaption>
        </figure>
      </section>

      <section className="container-custom section-rule">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2 className="font-serif text-3xl text-eco-green-900 sm:text-5xl">
              Five starting designs
            </h2>
            <p className="mt-2 text-sm text-eco-brown-800">
              {walletIllustrationNotice}
            </p>
          </div>
          <Link
            className="inline-flex min-h-11 items-center gap-1 font-semibold text-eco-green-800 underline underline-offset-4"
            href="/products/compare"
          >
            Compare wallet designs <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-5">
          {wallets.map((wallet) => (
            <WalletCard key={wallet.id} wallet={wallet} concise />
          ))}
        </div>
        <Link
          href="/products"
          className="mt-5 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-eco-green-800 underline"
        >
          View the complete catalogue{" "}
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </section>

      <section className="bg-eco-green-900 py-9 text-white md:py-14">
        <div className="container-custom">
          <h2 className="font-serif text-3xl sm:text-5xl">
            From design to approved sample
          </h2>
          <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {journey.map(({ title, href, image, description }, index) => (
              <li key={href}>
                <Link
                  href={href}
                  className="grid grid-cols-[88px_1fr] items-center gap-3 border-b border-white/25 py-2 sm:block sm:pb-4"
                >
                  <Plate
                    image={image}
                    sizes="(min-width: 1024px) 230px, (min-width: 640px) 44vw, 88px"
                  />
                  <div className="sm:mt-3">
                    <p className="text-xs font-semibold text-eco-brown-300">
                      Step {index + 1}
                    </p>
                    <h3 className="mt-0.5 font-serif text-lg leading-tight md:text-xl">
                      {title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-eco-green-100">
                      {description}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-custom py-10 md:py-16">
        <h2 className="font-serif text-3xl text-eco-green-900 sm:text-5xl">
          What are you deciding?
        </h2>
        <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-3 lg:gap-x-6">
          {decisions.map((decision) => (
            <VisualLink key={decision.href} {...decision} />
          ))}
        </div>
      </section>

      <section className="container-custom section-rule">
        <h2 className="font-serif text-3xl text-eco-green-900 sm:text-4xl">
          Choose how to source
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {[
            [
              "/private-label-leather-wallets",
              "Private label",
              "Choose a catalogue design and specify your branding, colour and packaging.",
            ],
            [
              "/custom-leather-wallet-manufacturer",
              "Custom development",
              "Bring a drawing, tech pack or reference. Confirm construction before sampling.",
            ],
            [
              "/wholesale-leather-wallets",
              "Wholesale",
              "Build an assortment and ask for a quote by SKU and quantity.",
            ],
          ].map(([href, title, description]) => (
            <Link
              key={href}
              href={href}
              className="border-l-2 border-eco-brown-300 py-2 pl-4"
            >
              <h3 className="font-serif text-2xl text-eco-green-900">
                {title}
              </h3>
              <p className="mt-1 text-sm text-eco-brown-800">{description}</p>
            </Link>
          ))}
        </div>
        <div className="mt-7">
          <DetailDisclosure label="What to agree before a bulk order">
            <p className="max-w-3xl text-sm leading-relaxed text-eco-brown-800">
              Share quantities by model, destination and a delivery window to
              discuss MOQ. Agree a physical sample for fit, leather and
              branding, plus inspection checks, packaging and shipment
              responsibilities. Keep the approved revision to compare against
              bulk production.
            </p>
          </DetailDisclosure>
        </div>
      </section>

      <section className="container-custom section-rule">
        <h2 className="font-serif text-3xl text-eco-green-900 sm:text-4xl">
          Bring something to your next sourcing conversation
        </h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-3 lg:gap-7">
          {foldGuide && (
            <VisualLink
              href={`/insights/${foldGuide.slug}`}
              title="Bifold or trifold?"
              image={visualGuide.folds}
              description="Compare construction before you pick a design."
              compact
            />
          )}
          {leatherGuide && leatherArt && (
            <VisualLink
              href={`/insights/${leatherGuide.slug}`}
              title="Full-grain or top-grain leather?"
              image={leatherArt.image}
              description="Understand hide layers and ask about the finish."
              compact
            />
          )}
          <VisualLink
            href="/resources/rfq-checklist"
            title="Manufacturing RFQ template"
            image={resourceCover("rfq-checklist")}
            description="Prepare comparable quote requests."
            compact
          />
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/insights" className="btn-secondary">
            Explore all sourcing guides
          </Link>
          <Link href="/resources" className="btn-secondary">
            Browse the buyer resource library
          </Link>
        </div>
      </section>
    </>
  );
}
