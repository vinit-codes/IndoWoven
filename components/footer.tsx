import { publishedInsights } from "../lib/insights";
import { contact } from "../lib/site";
import { briefPath } from "../lib/manufacturing-brief";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-eco-green-800 text-white">
      <div className="container-custom grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <p className="text-xs font-bold tracking-[.2em] text-eco-brown-300">
            INDOWOVEN
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-eco-green-100">
            Private-label leather wallet supply partner from India. Discuss
            model selection, custom development and your bulk order
            requirements.
          </p>
        </div>
        <div>
          <h2 className="font-semibold">Explore</h2>
          <nav className="mt-4 space-y-3 text-sm text-eco-green-100">
            <Link href="/products" className="block hover:text-white">
              Wallet collection
            </Link>
            <Link href="/resources" className="block hover:text-white">
              Buyer resources
            </Link>
            <Link href={briefPath} className="block hover:text-white">
              Manufacturing brief builder
            </Link>
            {publishedInsights.length > 0 && (
              <Link href="/insights" className="block hover:text-white">
                Insights
              </Link>
            )}
            <Link href="/about" className="block hover:text-white">
              About IndoWoven
            </Link>
            <Link href="/contact" className="block hover:text-white">
              Request a quote
            </Link>
          </nav>
        </div>
        <div>
          <h2 className="font-semibold">Private label</h2>
          <ul className="mt-4 space-y-3 text-sm text-eco-green-100">
            <li>
              <Link className="hover:text-white" href="/manufacturing">
                Production planning
              </Link>
            </li>
            <li>
              <Link className="hover:text-white" href="/customization">
                Logo and branding
              </Link>
            </li>
            <li>
              <Link className="hover:text-white" href="/materials">
                Leather and stitching
              </Link>
            </li>
            <li>
              <Link className="hover:text-white" href="/sampling">
                Wallet samples
              </Link>
            </li>
            <li>
              <Link className="hover:text-white" href="/packaging">
                Packaging
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-semibold">Contact</h2>
          <div className="mt-4 space-y-3 text-sm text-eco-green-100">
            <a
              className="block hover:text-white"
              href={`mailto:${contact.email}`}
            >
              {contact.email}
            </a>
            <a className="block hover:text-white" href={`tel:${contact.phone}`}>
              {contact.phoneLabel}
            </a>
            <span className="block">Kolkata, West Bengal, India</span>
          </div>
        </div>
      </div>
      <div className="border-t border-eco-green-700">
        <div className="container-custom py-5 text-xs text-eco-green-200">
          © {new Date().getFullYear()} IndoWoven. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
