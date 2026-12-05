import Link from "next/link";
import ManufacturingBuilder from "../../../components/manufacturing-builder";
import { briefPath } from "../../../lib/manufacturing-brief";
import { pageMetadata } from "../../../lib/site";

export const metadata = pageMetadata(
  briefPath,
  "Leather Wallet Manufacturing Brief Builder | IndoWoven",
  "Build a draft wallet manufacturing enquiry for supplier review. Record model, leather, branding, packaging and order preferences, then copy or print your brief.",
);

export default function BuilderPage() {
  return (
    <div className="container-custom py-7 md:py-12">
      <header className="print-exclude mx-auto mb-7 max-w-5xl">
        <h1 className="font-serif text-4xl text-eco-green-800 md:text-5xl">
          Build a wallet manufacturing brief
        </h1>
        <p className="mt-3 max-w-3xl text-lg text-gray-700">
          Start from the{" "}
          <Link href="/products" className="underline">
            wallet designs
          </Link>{" "}
          or a custom reference. Record what you know and leave open decisions
          for the manufacturer.
        </p>
        <p className="mt-3 max-w-3xl text-sm text-gray-700">
          Copy or print your brief free. Save a copy before refreshing or
          closing this tab.
        </p>
      </header>
      <ManufacturingBuilder />
      <section className="print-exclude mx-auto mt-10 max-w-5xl border-t border-eco-green-200 pt-6">
        <h2 className="font-serif text-2xl text-eco-green-800">
          What to include in a wallet RFQ
        </h2>
        <p className="mt-2 max-w-3xl text-gray-700">
          A useful brief gives a supplier the target design, fit requirements,
          material and logo preferences, packaging, quantities and delivery
          destination. The{" "}
          <Link href="/resources/rfq-checklist" className="underline">
            downloadable RFQ template
          </Link>{" "}
          helps you check what is known. Use the{" "}
          <Link href="/resources/sample-approval" className="underline">
            sample approval checklist
          </Link>{" "}
          when the design advances.
        </p>
      </section>
    </div>
  );
}
