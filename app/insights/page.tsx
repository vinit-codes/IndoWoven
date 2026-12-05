import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Plate, VisualLink } from "../../components/editorial-visuals";
import { publishedInsights, insightImage } from "../../lib/insights";
import { articleVisual, resourceCover } from "../../lib/visual-guide";
import { briefPath } from "../../lib/manufacturing-brief";
import { pageMetadata } from "../../lib/site";

const insightsMetadata = pageMetadata(
  "/insights",
  "Leather Wallet Sourcing Guides for Emerging Brands | IndoWoven",
  "Plan a leather wallet collection with guides to wallet construction, leather, Indian supplier selection and sample approval.",
);

export const metadata = {
  ...insightsMetadata,
  ...(publishedInsights.length === 0
    ? { robots: { index: false, follow: false } }
    : {}),
};

export default function InsightsPage() {
  const [featured, ...others] = publishedInsights;
  const groups = [
    ...new Set(publishedInsights.map(({ category }) => category)),
  ];
  return (
    <div className="container-custom py-7 md:py-12">
      <h1 className="font-serif text-4xl leading-none text-eco-green-900 md:text-6xl">
        Leather wallet sourcing guides
      </h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-eco-brown-800">
        Learn the decisions behind a wallet collection, from choosing the fold
        to approving a physical sample.
      </p>
      {featured && (
        <section
          aria-label="Featured guide"
          className="mt-6 grid items-center gap-4 md:grid-cols-[1.22fr_.78fr] md:gap-10"
        >
          <Link href={`/insights/${featured.slug}`}>
            <Plate
              image={
                articleVisual(featured.slug)?.image ?? insightImage(featured)
              }
              priority
              sizes="(min-width: 1280px) 690px, (min-width: 768px) 55vw, 94vw"
            />
          </Link>
          <div>
            <p className="text-sm font-semibold text-eco-brown-800">
              {featured.category}
            </p>
            <h2 className="mt-2 font-serif text-3xl leading-tight text-eco-green-900 md:text-4xl">
              {featured.title}
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-eco-brown-800">
              {featured.description}
            </p>
            <Link
              href={`/insights/${featured.slug}`}
              className="btn-primary mt-4 gap-2"
            >
              Read the guide <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}
      <section id="guides" className="section-rule mt-8 scroll-mt-24">
        <h2 className="font-serif text-3xl text-eco-green-900 sm:text-4xl">
          Explore by topic
        </h2>
        <nav aria-label="Guide topics" className="mt-2 flex flex-wrap gap-x-4">
          {groups.map((category, index) => (
            <a
              key={category}
              href={`#topic-${index + 1}`}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-eco-green-800 underline"
            >
              {category}
            </a>
          ))}
        </nav>
        <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 md:gap-6">
          {others.map((article) => (
            <article
              key={article.slug}
              id={`topic-${groups.indexOf(article.category) + 1}`}
              className="scroll-mt-24"
            >
              <p className="mb-2 text-xs font-semibold text-eco-brown-700">
                {article.category}
              </p>
              <VisualLink
                href={`/insights/${article.slug}`}
                image={
                  articleVisual(article.slug)?.image ?? insightImage(article)
                }
                title={article.title}
                description={article.description}
              />
            </article>
          ))}
        </div>
        {featured && (
          <Link
            id={`topic-${groups.indexOf(featured.category) + 1}`}
            href={`/insights/${featured.slug}`}
            className="mt-4 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-eco-green-800 underline"
          >
            Wallet designs guide <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        )}
      </section>
      <section className="section-rule grid items-center gap-5 md:grid-cols-[.7fr_1fr] md:gap-12">
        <Plate
          image={resourceCover("sample-approval")}
          sizes="(min-width: 768px) 475px, 93vw"
        />
        <div>
          <h2 className="font-serif text-3xl text-eco-green-900 sm:text-4xl">
            Put the guides to work
          </h2>
          <p className="mt-2 text-sm text-eco-brown-800">
            Download the worksheet that matches your next decision, or bring
            your choices into the brief builder.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/resources" className="btn-secondary">
              Browse buyer templates
            </Link>
            <Link href={briefPath} className="btn-primary">
              Build a manufacturing brief
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
