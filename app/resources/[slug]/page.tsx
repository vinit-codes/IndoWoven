import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Breadcrumbs from "../../../components/breadcrumbs";
import PrintAction from "../../../components/print-action";
import { briefPath } from "../../../lib/manufacturing-brief";
import { buyerResources, resourceVersion } from "../../../lib/buyer-resources";
import { pageMetadata } from "../../../lib/site";
import { resourceCover, resourcePreviews } from "../../../lib/visual-guide";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return buyerResources.map(({ slug }) => ({ slug }));
}

async function getResource(params: Props["params"]) {
  const { slug } = await params;
  const resource = buyerResources.find((item) => item.slug === slug);
  if (!resource) notFound();
  return resource;
}

export async function generateMetadata({ params }: Props) {
  const resource = await getResource(params);
  return pageMetadata(
    `/resources/${resource.slug}`,
    `${resource.title} | IndoWoven`,
    resource.description,
    {
      src: `/images/social/${resource.slug}.jpg`,
      alt: resourceCover(resource.slug).alt,
      width: 1200,
      height: 630,
    },
  );
}

export default async function BuyerResourcePage({ params }: Props) {
  const resource = await getResource(params);
  const preview = resourcePreviews[resource.slug];
  return (
    <>
      <div className="print-exclude">
        <Breadcrumbs
          items={[
            { href: "/resources", label: "Buyer resources" },
            { href: `/resources/${resource.slug}`, label: resource.title },
          ]}
        />
      </div>
      <div className="container-custom py-8 md:py-12">
        <article
          data-print-document
          className="max-w-4xl rounded-xl border border-eco-green-200 bg-white p-5 sm:p-8"
        >
          <header className="border-b-2 border-eco-green-700 pb-5">
            <p className="text-sm font-bold text-eco-green-700">
              IndoWoven · Template v{resourceVersion}
            </p>
            <h1 className="mt-2 font-serif text-4xl text-eco-green-800 md:text-5xl">
              {resource.title}
            </h1>
            <p className="mt-3 max-w-3xl text-gray-700">
              {resource.description}
            </p>
            <div className="print-exclude mb-1 mt-5 flex flex-wrap gap-2">
              <a
                href={`/resources/${resource.slug}/download`}
                className="btn-primary"
                download
              >
                Download editable template (.txt)
              </a>
              <PrintAction resource={resource.slug} />
            </div>
          </header>
          <h2 className="mt-5 font-serif text-2xl text-eco-green-800">
            Who should use it
          </h2>
          <p className="mt-2 text-gray-700">{resource.audience}</p>
          <h2 className="mt-5 font-serif text-2xl text-eco-green-800">
            How to complete it
          </h2>
          <p className="mt-2 text-gray-700">{resource.instructions}</p>
          <p className="mt-4 text-sm text-gray-800">
            Project / SKU ___________________ Date / revision _______________
          </p>
          <ol className="mt-6 list-decimal space-y-4 pl-6 text-gray-800">
            {resource.items.map((item) => (
              <li key={item}>
                {item}
                <p className="mt-2 border-b border-gray-500 pb-2 text-xs text-gray-700">
                  Decision, observations or evidence
                </p>
              </li>
            ))}
          </ol>
          <h2 className="mt-6 font-serif text-2xl text-eco-green-800">
            Manufacturer confirmation
          </h2>
          <p className="mt-2 text-gray-700">{resource.confirmation}</p>
          <p className="mt-3 border-b border-gray-500 pb-3 text-sm text-gray-700">
            Confirmed by, date and remaining questions
          </p>
        </article>
        <details className="print-exclude mt-6 max-w-md rounded-md border border-eco-brown-200 p-4">
          <summary className="cursor-pointer font-semibold text-eco-green-800">
            Preview the printed first page
          </summary>
          <Image
            src={preview.src}
            alt={preview.alt}
            width={408}
            height={530}
            sizes="(min-width: 640px) 408px, calc(100vw - 64px)"
            className="mt-3 h-auto w-full rounded-sm"
          />
        </details>
        <div className="print-exclude mt-6 flex flex-wrap gap-4 font-semibold text-eco-green-800">
          <Link href={resource.relatedHref} className="underline">
            {resource.relatedLabel}
          </Link>
          {resource.relatedHref !== briefPath && (
            <Link href={briefPath} className="underline">
              Build a wallet manufacturing brief
            </Link>
          )}
          <Link href="/resources" className="underline">
            See all buyer resources
          </Link>
        </div>
      </div>
    </>
  );
}
