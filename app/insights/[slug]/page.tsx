import { Plate, VisualLink } from "../../../components/editorial-visuals";
import { articleVisual, visualGuide } from "../../../lib/visual-guide";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "../../../components/breadcrumbs";
import JsonLd from "../../../components/json-ld";
import { insightImage, publishedInsights } from "../../../lib/insights";
import { absoluteUrl, pageMetadata } from "../../../lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedInsights.map(({ slug }) => ({ slug }));
}

async function articleFor(params: Props["params"]) {
  const { slug } = await params;
  const article = publishedInsights.find((item) => item.slug === slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata({ params }: Props) {
  const article = await articleFor(params);
  const visual = articleVisual(article.slug);
  return pageMetadata(
    `/insights/${article.slug}`,
    `${article.title} | IndoWoven`,
    article.description,
    visual
      ? {
          src: `/images/social/${visual.social}.jpg`,
          alt: visual.image.alt,
          width: 1200,
          height: 630,
        }
      : insightImage(article),
    "article",
  );
}

export default async function InsightPage({ params }: Props) {
  const article = await articleFor(params);
  const visual = articleVisual(article.slug);
  const related = publishedInsights.filter(
    (item) => item.slug !== article.slug,
  );
  const relatedArticles = [
    ...related.filter((item) => item.category === article.category),
    ...related.filter((item) => item.category !== article.category),
  ].slice(0, 2);
  return (
    <>
      <Breadcrumbs
        items={[
          { href: "/insights", label: "Insights" },
          { href: `/insights/${article.slug}`, label: article.title },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: article.title,
          description: article.description,
          datePublished: article.publishedAt,
          dateModified: article.updatedAt,
          mainEntityOfPage: absoluteUrl(`/insights/${article.slug}`),
          author: { "@type": "Organization", name: article.author },
          publisher: { "@id": absoluteUrl("/#organization") },
        }}
      />
      <article className="container-custom pb-12 pt-4 md:pt-9">
        <header className="grid items-center gap-5 border-b border-eco-brown-200 pb-7 md:grid-cols-[1.06fr_.94fr] md:gap-10 md:pb-10">
          <div>
            <p className="text-sm font-semibold text-eco-brown-700">
              {article.category}
            </p>
            <h1 className="mt-2 font-serif text-4xl leading-[1.02] text-eco-green-900 md:text-6xl">
              {article.title}
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-eco-brown-800">
              {article.description}
            </p>
            <p className="mt-3 text-xs text-eco-brown-800">
              Editorial guide by {article.author}.
              {article.publishedAt && (
                <>
                  {" "}
                  Published{" "}
                  <time dateTime={article.publishedAt}>{article.publishedAt}</time>.
                </>
              )}
              {article.reviewer && ` Reviewed by ${article.reviewer}.`}
              {article.updatedAt && (
                <>
                  {" "}
                  Updated{" "}
                  <time dateTime={article.updatedAt}>{article.updatedAt}</time>.
                </>
              )}
            </p>
          </div>
          {(visual || article.hero) && (
            <Plate
              image={visual?.image ?? insightImage(article)}
              caption={visual?.caption}
              priority
              sizes="(min-width: 1280px) 560px, (min-width: 768px) 47vw, 93vw"
            />
          )}
        </header>
        <div className="mx-auto max-w-3xl">
          {visual && (
            <aside className="mt-6 border-l-4 border-eco-brown-400 bg-eco-brown-100 p-4">
              <h2 className="font-serif text-xl text-eco-green-900">
                The decision in brief
              </h2>
              <p className="mt-1 leading-relaxed text-eco-brown-900">
                {visual.answer}
              </p>
            </aside>
          )}
          {article.sections.length >= 3 && (
            <nav aria-label="In this guide" className="mt-7">
              <ul className="space-y-1">
                {article.sections.map(({ title }, index) => (
                  <li key={title}>
                    <a className="underline" href={`#section-${index + 1}`}>
                      {title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          {article.sections.map(
            ({ title, paragraphs, figure, table }, index) => (
              <section
                key={title}
                className="mt-8 scroll-mt-28"
                id={`section-${index + 1}`}
              >
                <h2 className="font-serif text-2xl text-eco-green-800">
                  {title}
                </h2>
                {paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-3 leading-relaxed text-gray-700"
                  >
                    {paragraph}
                  </p>
                ))}
                {index === 1 &&
                  article.slug === "bifold-vs-trifold-wallets" && (
                    <div className="mt-5">
                      <Plate
                        image={visualGuide.thickness}
                        caption="Illustration. Stack and test the actual contents before comparing profile."
                      />
                    </div>
                  )}
                {index === 1 &&
                  article.slug ===
                    "full-grain-vs-top-grain-leather-wallets" && (
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      <Plate
                        image={visualGuide.finish}
                        caption="Illustrated differences in finish and sheen."
                      />
                      <Plate
                        image={visualGuide.variation}
                        caption="Compare an agreed shade range in consistent light."
                      />
                    </div>
                  )}
                {index === 1 &&
                  article.slug ===
                    "leather-wallet-sample-approval-checklist" && (
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      <Plate
                        image={visualGuide.workmanshipChecks}
                        caption="Illustrated checks for stitch spacing, edge finish and logo position."
                      />
                      <Plate
                        image={visualGuide.packaging}
                        caption="Check fit and labels on the actual unit pack."
                      />
                    </div>
                  )}
                {figure && (
                  <figure className="mt-5 rounded-md bg-eco-brown-100 p-4">
                    {figure.rows.map((row) => (
                      <p
                        className="text-sm font-semibold text-eco-green-800"
                        key={row}
                      >
                        {row}
                      </p>
                    ))}
                    <figcaption className="mt-2 text-sm text-gray-700">
                      {figure.caption}
                    </figcaption>
                  </figure>
                )}
                {table && (
                  <div
                    role="region"
                    aria-label={table.caption}
                    tabIndex={0}
                    className="mt-5 overflow-x-auto rounded-md border border-eco-green-200"
                  >
                    <table className="w-full min-w-[29rem] bg-white text-left text-sm">
                      <caption className="bg-eco-brown-50 p-3 text-left text-gray-800">
                        {table.caption}
                      </caption>
                      <thead className="bg-eco-green-50 text-eco-green-800">
                        <tr>
                          {table.headers.map((head) => (
                            <th className="p-3" scope="col" key={head}>
                              {head}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {table.rows.map(([row, ...cells]) => (
                          <tr
                            className="border-t border-eco-green-100"
                            key={row}
                          >
                            <th
                              scope="row"
                              className="p-3 align-top text-eco-green-800"
                            >
                              {row}
                            </th>
                            {cells.map((cell, index) => (
                              <td
                                key={table.headers[index + 1]}
                                className="p-3 align-top"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ),
          )}
          {article.faqs?.length ? (
            <section className="mt-8">
              <h2 className="font-serif text-2xl text-eco-green-800">
                Common questions
              </h2>
              {article.faqs.map(({ question, answer }) => (
                <div key={question} className="mt-3">
                  <h3 className="font-semibold text-eco-green-800">
                    {question}
                  </h3>
                  <p className="mt-2 text-gray-700">{answer}</p>
                </div>
              ))}
            </section>
          ) : null}
          {article.sources?.length ? (
            <section className="mt-8">
              <h2 className="font-serif text-2xl text-eco-green-800">
                Sources
              </h2>
              <ul className="mt-3 space-y-2">
                {article.sources.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="underline">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <section className="mt-8">
            <h2 className="font-serif text-2xl text-eco-green-800">
              Continue planning your order
            </h2>
            <ul className="mt-3 space-y-2">
              {article.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            {relatedArticles.length > 0 && (
              <div className="mt-5 grid grid-cols-2 gap-4">
                {relatedArticles.map((guide) => (
                  <VisualLink
                    key={guide.slug}
                    href={`/insights/${guide.slug}`}
                    title={guide.title}
                    image={
                      articleVisual(guide.slug)?.image ?? insightImage(guide)
                    }
                    description={guide.description}
                  />
                ))}
              </div>
            )}
            {article.action && (
              <Link
                href={article.action.href}
                className="btn-primary mt-6 inline-block"
              >
                {article.action.label}
              </Link>
            )}
          </section>
        </div>
      </article>
    </>
  );
}
