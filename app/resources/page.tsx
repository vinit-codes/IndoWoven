import { briefPath } from "../../lib/manufacturing-brief";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { buyerResources } from "../../lib/buyer-resources";
import { resourceCover } from "../../lib/visual-guide";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata(
  "/resources",
  "Leather Wallet Sourcing Checklists & Templates | IndoWoven",
  "Download RFQ, sample approval, build specification and quality inspection templates for bulk leather wallet sourcing.",
);

export default function ResourcesPage() {
  return (
    <div className="container-custom py-7 md:py-12">
      <h1 className="font-serif text-4xl leading-tight text-eco-green-900 md:text-6xl">
        Wallet sourcing checklists and templates
      </h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-eco-brown-800">
        Use the actual worksheets to prepare comparable quotes, record a sample
        approval or inspect a bulk batch.
      </p>
      <Link href={briefPath} className="btn-secondary mt-4">
        Build an interactive manufacturing brief
      </Link>
      <section
        id="templates"
        className="mt-8 scroll-mt-24"
        aria-label="Downloadable buyer templates"
      >
        <ul className="grid gap-x-8 gap-y-7 lg:grid-cols-2">
          {buyerResources.map((resource) => {
            const cover = resourceCover(resource.slug, "portrait");
            return (
              <li
                key={resource.slug}
                className="grid grid-cols-[minmax(100px,.68fr)_1fr] items-center gap-3 border-b border-eco-brown-200 pb-5 sm:gap-5"
              >
                <Link
                  href={`/resources/${resource.slug}`}
                  aria-label={`Preview ${resource.title}`}
                  className="relative block aspect-[22/27] overflow-hidden rounded-md bg-[#eee5d7]"
                >
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    fill
                    sizes="(min-width: 1280px) 225px, (min-width: 640px) 35vw, 42vw"
                    className="object-contain"
                  />
                </Link>
                <div className="min-w-0">
                  <h2 className="font-serif text-lg leading-tight text-eco-green-900 sm:text-3xl">
                    {resource.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-eco-brown-800 sm:text-sm">
                    {resource.description}
                  </p>
                  <p className="mt-2 text-xs text-eco-brown-800">
                    {resource.audience}
                  </p>
                  <Link
                    href={`/resources/${resource.slug}`}
                    className="mt-2 flex min-h-11 w-fit items-center gap-1 text-sm font-semibold text-eco-green-800 underline"
                  >
                    Open worksheet <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                  <a
                    href={`/resources/${resource.slug}/download`}
                    download
                    className="flex min-h-11 w-fit items-center gap-1 text-xs font-semibold text-eco-green-800 underline"
                  >
                    <Download size={14} className="shrink-0" aria-hidden="true" />{" "}
                    Editable text
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
