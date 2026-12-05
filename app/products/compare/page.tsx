import Link from "next/link";
import Breadcrumbs from "../../../components/breadcrumbs";
import ModelComparison from "../../../components/model-comparison";
import { pageMetadata } from "../../../lib/site";

export const metadata = pageMetadata(
  "/products/compare",
  "Compare Bifold Wallet Designs D1–D5 | IndoWoven",
  "Compare five bifold wallet design references by dimensions, slots, cash compartment and collection role before shortlisting models for your brief.",
);

export default function ComparePage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { href: "/products", label: "Wallet designs" },
          { href: "/products/compare", label: "Compare models" },
        ]}
      />
      <div className="container-custom pb-14 pt-5">
        <h1 className="font-serif text-4xl text-eco-green-800 md:text-5xl">
          Compare wallet interiors
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-gray-700">
          Choose two or three designs to see how their interiors, capacities and
          proportions differ. Treat the dimensions and capacities as design
          references for your{" "}
          <Link className="underline" href="/sampling">
            sample review
          </Link>
          .
        </p>
        <ModelComparison />
        <p className="mt-6 text-gray-700">
          Once a silhouette fits your range,{" "}
          <Link
            href="/materials"
            className="font-semibold text-eco-green-800 underline"
          >
            compare leather characteristics
          </Link>{" "}
          before you prepare a brief.
        </p>
      </div>
    </>
  );
}
