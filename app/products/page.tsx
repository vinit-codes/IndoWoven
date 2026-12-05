import Link from "next/link";
import CollectionShortlist from "../../components/collection-shortlist";
import { WalletCard } from "../../components/wallet-cards";
import { Plate } from "../../components/editorial-visuals";
import { pageMetadata } from "../../lib/site";
import {
  collectionImage,
  walletIllustrationNotice,
  wallets,
} from "../../lib/wallets";
import { briefPath } from "../../lib/manufacturing-brief";

export const metadata = pageMetadata(
  "/products",
  "Bifold Leather Wallet Models for Bulk Orders | IndoWoven",
  "Compare five bifold wallet designs by dimensions, card capacity and construction. Choose a model for private label or a wholesale quote.",
);

export default function ProductsPage() {
  return (
    <>
      <header className="container-custom my-5 grid items-center gap-5 border-b border-eco-brown-200 pb-6 md:my-8 md:grid-cols-[1fr_.77fr] md:gap-12 md:pb-8">
        <div>
          <h1 className="font-serif text-4xl leading-none text-eco-green-900 sm:text-6xl">
            Bifold wallet designs for private label
          </h1>
          <p className="mt-3 max-w-xl leading-relaxed text-eco-brown-800">
            Compare the interiors, shortlist the designs that fit your range,
            then specify materials and branding.
          </p>
          <Link href="#shortlist" className="btn-primary mt-4">
            Start your shortlist
          </Link>
        </div>
        <div className="hidden sm:block">
          <Plate
            image={collectionImage}
            caption="AI-generated collection design reference"
          />
        </div>
      </header>
      <section className="container-custom pb-12">
        <CollectionShortlist />
        <div className="mb-5">
          <h2 className="font-serif text-3xl text-eco-green-900 sm:text-4xl">
            Explore D1–D5 interiors
          </h2>
          <p className="mt-2 text-sm text-eco-brown-800">
            {walletIllustrationNotice}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-7">
          {wallets.map((wallet) => (
            <WalletCard key={wallet.id} wallet={wallet} />
          ))}
        </div>
        <section className="mt-9 border-t border-eco-brown-200 pt-6">
          <h2 className="font-serif text-2xl text-eco-green-900">
            Develop around your own design
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-eco-brown-800">
            Send a reference, estimated quantities and destination. MOQ and
            quotations depend on the model, customization, packaging and
            destination.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href={briefPath} className="btn-primary">
              Build a manufacturing brief
            </Link>
            <Link
              href="/custom-leather-wallet-manufacturer"
              className="btn-secondary"
            >
              Explore custom development
            </Link>
          </div>
        </section>
      </section>
    </>
  );
}
