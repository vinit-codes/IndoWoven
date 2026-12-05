import Link from "next/link";
import { absoluteUrl } from "../lib/site";
import JsonLd from "./json-ld";

export default function Breadcrumbs({
  items,
}: {
  items: { href: string; label: string }[];
}) {
  const crumbs = [{ href: "/", label: "Home" }, ...items];
  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="container-custom py-4 text-sm text-eco-green-700"
      >
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {crumbs.map(({ href, label }, index) => (
            <li key={href} className="flex items-center gap-2">
              {index > 0 && <span aria-hidden="true">/</span>}
              {index === crumbs.length - 1 ? (
                <span aria-current="page" className="font-semibold">
                  {label}
                </span>
              ) : (
                <Link href={href} className="hover:underline">
                  {label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map(({ href, label }, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: label,
            item: absoluteUrl(href),
          })),
        }}
      />
    </>
  );
}
