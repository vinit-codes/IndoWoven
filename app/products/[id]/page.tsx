import { BriefLink, ModelActions } from "../../../components/buyer-actions";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Plate, DetailDisclosure } from "../../../components/editorial-visuals";
import { visualGuide } from "../../../lib/visual-guide";
import { walletDistinctions } from "../../../lib/wallet-visuals";
import Breadcrumbs from "../../../components/breadcrumbs";
import JsonLd from "../../../components/json-ld";
import WalletGallery from "../../../components/wallet-gallery";
import { absoluteUrl, contact, pageMetadata } from "../../../lib/site";
import { wallets } from "../../../lib/wallets";

type ProductPageProps = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return wallets.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { id } = await params;
  const product = wallets.find((wallet) => wallet.id === id);
  if (!product) notFound();
  return pageMetadata(
    `/products/${id}`,
    `${product.title} Leather Wallet | Model ${product.code} | IndoWoven`,
    product.description,
    product.images[0],
  );
}

const buyerUse = {
  d1: "For compact everyday assortments. Test the four-slot layout with your intended card load and check whether the wallet still closes to the target thickness.",
  d2: "For collections where card access and interior styling matter. Use the sample to approve the curved slot profile, finger clearance and stitch line around the cut-outs.",
  d3: "For a core retail bifold with six card slots. Check the loaded profile and use a repeat-order specification for colour, stitching and edge finish across your assortment.",
  d4: "For buyers who need additional organization. Confirm window clarity, fit and access with the ID format you expect buyers to carry, and check the edges around the window.",
  d5: "For a taller wallet with a divided bill area. Test your intended notes on both sides of the divider and check how the fold closes when the slip pockets are loaded.",
} as const;

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = wallets.find((wallet) => wallet.id === id);
  if (!product) notFound();
  const quote = `/contact?model=${product.id}`;
  const whatsapp = `${contact.whatsapp}?text=${encodeURIComponent(`Hello IndoWoven, I would like a bulk quote for ${product.code} ${product.title}.`)}`;
  const relatedIds = {
    d1: ["d2", "d3"],
    d2: ["d1", "d3"],
    d3: ["d1", "d4"],
    d4: ["d3", "d5"],
    d5: ["d2", "d4"],
  }[product.id];
  const related = wallets.filter((wallet) => relatedIds.includes(wallet.id));

  return (
    <div>
      <div className="border-b border-eco-brown-200 bg-eco-brown-50">
        <Breadcrumbs
          items={[
            { href: "/products", label: "Wallet models" },
            { href: `/products/${id}`, label: product.title },
          ]}
        />
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: `${product.title} Leather Wallet`,
          description: product.description,
          sku: product.code,
          url: absoluteUrl(`/products/${id}`),
        }}
      />

      <section className="container-custom grid gap-5 py-5 sm:gap-8 lg:grid-cols-[1.06fr_.94fr] lg:grid-rows-[auto_1fr] lg:py-11">
        <header className="lg:col-start-2 lg:row-start-1">
          <p className="text-xs font-semibold text-eco-brown-700">
            Model {product.code}
          </p>
          <h1 className="mt-2 font-serif text-4xl leading-[1.02] text-eco-green-900 sm:text-6xl">
            {product.title} Leather Wallet
          </h1>
          <p className="mt-3 font-semibold text-eco-green-800">
            {walletDistinctions[product.id]}
          </p>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-eco-brown-800">
            {product.description}
          </p>
        </header>
        <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <WalletGallery
            key={id}
            images={product.images}
            provenance={product.imageProvenance}
          />
        </div>
        <div className="lg:col-start-2 lg:row-start-2">
          <dl className="grid grid-cols-2 gap-3 border-y border-eco-brown-200 py-3 text-sm">
            {product.specs
              .filter(({ label }) =>
                [
                  "Closed size",
                  "Card capacity",
                  "Main card capacity",
                  "Bill compartment",
                  "Reference material",
                ].includes(label),
              )
              .map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-xs text-eco-brown-700">{label}</dt>
                  <dd className="mt-1 font-semibold text-eco-green-900">
                    {value}
                  </dd>
                </div>
              ))}
          </dl>
          <p className="mt-3 text-sm text-eco-brown-800">
            {product.positioning}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <BriefLink ids={[product.id]} className="btn-primary">
              Add {product.code} to manufacturing brief
            </BriefLink>
            <Link href={quote} className="btn-secondary">
              Request a bulk quote for {product.code}
            </Link>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-4">
            <ModelActions id={product.id} code={product.code} />
            <Link
              href="/products/compare"
              className="inline-flex min-h-11 items-center text-sm font-semibold underline"
            >
              Compare models
            </Link>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-sm font-semibold underline"
            >
              Ask on WhatsApp
            </a>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-eco-brown-800">
            {product.verified?.sampleAvailability ??
              "Confirm physical sample availability and MOQ during quotation."}
          </p>
        </div>
      </section>

      <section className="container-custom section-rule">
        <div className="grid items-center gap-5 md:grid-cols-[1fr_1fr] md:gap-9">
          <Plate
            image={visualGuide.anatomy}
            caption="Illustrated bifold features to check on a physical sample."
          />
          <div>
            <h2 className="font-serif text-3xl text-eco-green-900 md:text-4xl">
              Evaluate {product.code} for your collection
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-eco-brown-800">
              {buyerUse[product.id]}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-eco-brown-800">
              Confirm finish and functional fit on a sample, then agree how to
              check them in bulk.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold text-eco-green-800">
              <Link href="/sampling" className="underline">
                Plan sample approval
              </Link>
              <Link href="/quality-control" className="underline">
                Review quality checks
              </Link>
              <Link href="/customization#branding" className="underline">
                Explore branding positions
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-6">
          <DetailDisclosure label="Full reference measurements and manufacturing specifications">
            <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {product.specs.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex justify-between gap-3 border-b border-eco-brown-200 py-2 text-sm"
                >
                  <dt className="text-eco-brown-800">{label}</dt>
                  <dd className="text-right font-semibold text-eco-green-900">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm text-eco-brown-800">
              These are design references. Ask about card-slot configuration,
              logo marking, leather and thread colour, lining, and packaging
              when preparing your quote.
            </p>
          </DetailDisclosure>
        </div>
      </section>
      <section className="container-custom py-12">
        <h2 className="font-serif text-3xl text-eco-green-800">
          Compare related bifolds
        </h2>
        <ul className="mt-4 flex flex-wrap gap-5">
          {related.map((wallet) => (
            <li key={wallet.id}>
              <Link
                className="font-semibold text-eco-green-800 underline"
                href={`/products/${wallet.id}`}
              >
                {wallet.title} ({wallet.code})
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-gray-700">
          Review{" "}
          <Link className="underline" href="/materials">
            leather specifications
          </Link>
          ,{" "}
          <Link className="underline" href="/customization">
            branding options
          </Link>{" "}
          and{" "}
          <Link className="underline" href="/packaging">
            packaging details
          </Link>{" "}
          before submitting your brief.
        </p>
      </section>
    </div>
  );
}
