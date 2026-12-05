import Breadcrumbs from "../../components/breadcrumbs";
import CommercialVisuals, {
  commercialArt,
} from "../../components/commercial-visuals";
import { Plate } from "../../components/editorial-visuals";
import { briefPath } from "../../lib/manufacturing-brief";
import Link from "next/link";
import { notFound } from "next/navigation";
import { commercialPages } from "../../lib/commercial-pages";
import { pageMetadata } from "../../lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return commercialPages.map(({ slug }) => ({ slug }));
}

async function getPage(params: Props["params"]) {
  const { slug } = await params;
  const page = commercialPages.find((item) => item.slug === slug);
  if (!page) notFound();
  return page;
}

export async function generateMetadata({ params }: Props) {
  const page = await getPage(params);
  return pageMetadata(`/${page.slug}`, page.title, page.description);
}

export default async function CommercialLanding({ params }: Props) {
  const page = await getPage(params);
  const art = commercialArt[page.slug];
  return (
    <>
      <Breadcrumbs items={[{ href: `/${page.slug}`, label: page.label }]} />
      <header className="container-custom grid items-center gap-5 pb-8 pt-3 sm:pt-7 md:grid-cols-[1fr_1.05fr] md:gap-12 md:pb-12">
        <div>
          <h1 className="max-w-4xl font-serif text-4xl leading-[1.02] tracking-[-.02em] text-eco-green-900 sm:text-5xl lg:text-6xl">
            {page.heading}
          </h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-eco-brown-800">
            {page.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href={page.intent ? "/contact?intent=sample" : "/contact"}
              className="btn-primary"
            >
              {page.cta}
            </Link>
            <Link href={briefPath} className="btn-secondary">
              Build a manufacturing brief
            </Link>
          </div>
        </div>
        {art && (
          <Plate
            image={art.image}
            caption={art.caption}
            priority
            sizes="(min-width: 1280px) 580px, (min-width: 768px) 46vw, calc(100vw - 32px)"
          />
        )}
      </header>
      <CommercialVisuals slug={page.slug} />
      <div className="container-custom section-rule">
        <h2 className="mb-3 font-serif text-3xl text-eco-green-900 sm:text-4xl">
          What to confirm
        </h2>
        <div className="divide-y divide-eco-brown-200 border-y border-eco-brown-200">
          {page.sections.map(({ heading, copy, link }) => (
            <section
              key={heading}
              className="grid gap-2 py-4 md:grid-cols-[.67fr_1.33fr] md:gap-8 md:py-5"
            >
              <h3 className="font-serif text-2xl text-eco-green-900">
                {heading}
              </h3>
              <div>
                <p className="max-w-2xl text-sm leading-relaxed text-eco-brown-800">
                  {copy}
                </p>
                {link && (
                  <Link
                    href={link.href}
                    className="mt-2 inline-flex min-h-9 items-center text-sm font-semibold text-eco-green-800 underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            </section>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold text-eco-green-800">
          <Link href="/products/compare" className="underline">
            Compare bifold designs
          </Link>
          <Link href="/materials" className="underline">
            Choose leather and finish
          </Link>
          {page.slug !== "sampling" && (
            <Link href="/sampling" className="underline">
              Plan sample approval
            </Link>
          )}
          <Link href="/resources" className="underline">
            Buyer templates and checklists
          </Link>
        </div>
      </div>
    </>
  );
}
