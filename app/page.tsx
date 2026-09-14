import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { heroImages, wallets } from "../lib/wallets";

const buyerConcerns = [
  [
    "01",
    "Sample-to-bulk mismatch",
    "Protect the dimensions, construction and finishing approved in the sample.",
  ],
  [
    "02",
    "Brand details get lost",
    "Align logo, color, stitching, internal layout and packaging clearly.",
  ],
  [
    "03",
    "Quality found too late",
    "Check finished goods against the agreed requirements before dispatch.",
  ],
];

export default function Home() {
  return (
    <div>
      {/* Hero and primary calls to action */}
      <section className="relative overflow-hidden bg-eco-green-900 text-white">
        <div className="container-custom grid gap-12 py-16 md:grid-cols-[1.02fr_.98fr] md:py-24 lg:py-28">
          <div className="relative z-10 flex flex-col justify-center">
            <p className="mb-5 text-xs font-bold tracking-[0.22em] text-eco-brown-300">
              INDIA · B2B EXPORT SUPPLY
            </p>
            <h1 className="max-w-3xl font-serif text-5xl leading-[.95] tracking-tight sm:text-6xl lg:text-7xl">
              Leather wallets, made for{" "}
              <span className="text-eco-brown-300">your brand.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-eco-green-100">
              Source customized leather wallets with flexible MOQ, sample
              approval, managed quality checks and export coordination.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="btn-primary inline-flex items-center gap-2"
              >
                Request a quote <ArrowRight size={17} />
              </Link>
              <Link
                href="/products"
                className="rounded-md border border-white/40 px-6 py-3 font-semibold transition hover:bg-white/10"
              >
                Explore wallets
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-2 text-xs font-medium text-eco-green-100">
              {[
                "Flexible MOQ",
                "Private label",
                "Sample before bulk",
                "Export from India",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/20 px-3 py-2"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="relative min-h-[380px] overflow-hidden rounded-[2rem] border border-white/15 bg-eco-green-800 shadow-2xl md:min-h-[520px]">
            <Image
              src={heroImages[0]}
              alt="IndoWoven leather wallet collection"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-eco-green-900/80 to-transparent p-7">
              <p className="text-sm font-semibold tracking-wide">
                PRIVATE-LABEL LEATHER WALLET COLLECTION
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* At-a-glance buyer benefits */}
      <section className="border-b border-eco-green-100 bg-white">
        <div className="container-custom grid grid-cols-2 divide-x divide-eco-green-100 md:grid-cols-4">
          {[
            ["Private Label", "Custom development"],
            ["Flexible MOQ", "Model-specific quantities"],
            ["Managed QC", "Before dispatch"],
            ["Export Ready", "From India worldwide"],
          ].map(([title, caption]) => (
            <div key={title} className="py-6 text-center">
              <strong className="block text-sm text-eco-green-800">
                {title}
              </strong>
              <span className="text-xs text-gray-500">{caption}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Common risks for private-label buyers */}
      <section className="bg-eco-brown-50 py-20">
        <div className="container-custom">
          <p className="text-xs font-bold tracking-[.2em] text-eco-brown-600">
            THE BUYER PROBLEM
          </p>
          <h2 className="mt-4 max-w-4xl font-serif text-4xl leading-tight text-eco-green-800 md:text-5xl">
            The risk isn&apos;t finding a wallet. It&apos;s receiving a bulk
            order that isn&apos;t the wallet you approved.
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {buyerConcerns.map(([num, title, copy]) => (
              <article
                key={num}
                className="rounded-2xl border border-eco-brown-200 bg-white p-7"
              >
                <span className="text-xs font-bold text-eco-brown-600">
                  {num}
                </span>
                <h3 className="mt-8 text-xl font-semibold text-eco-green-800">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured wallet models */}
      <section className="py-20">
        <div className="container-custom">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold tracking-[.2em] text-eco-brown-600">
                WALLET COLLECTION
              </p>
              <h2 className="mt-3 font-serif text-4xl text-eco-green-800 md:text-5xl">
                A focused bifold collection for private label.
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1 font-semibold text-eco-green-700 hover:text-eco-brown-700"
            >
              View all models <ChevronRight size={18} />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {wallets.slice(0, 3).map((wallet) => (
              <Link
                key={wallet.id}
                href={`/products/${wallet.id}`}
                className="group overflow-hidden rounded-2xl border border-eco-green-100 bg-white transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-eco-brown-50">
                  <Image
                    src={wallet.images[0]}
                    alt={wallet.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-bold tracking-[.16em] text-eco-brown-600">
                    MODEL {wallet.code}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl text-eco-green-800">
                    {wallet.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600">{wallet.tagline}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-eco-green-700">
                    View model <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Three-step private-label process */}
      <section className="bg-eco-green-50 py-20">
        <div className="container-custom grid gap-10 md:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="text-xs font-bold tracking-[.2em] text-eco-brown-600">
              PRIVATE LABEL — SIMPLIFIED
            </p>
            <h2 className="mt-3 font-serif text-4xl text-eco-green-800 md:text-5xl">
              Choose it. Make it yours. Approve it.
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-gray-600">
              Start with one of our wallet models or send your own reference. We
              align the changes, develop a sample, and move to production after
              approval.
            </p>
            <Link href="/contact" className="btn-primary mt-7 inline-flex">
              Discuss your project
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              [
                "01",
                "Choose",
                "Pick a collection model or send a reference photo.",
              ],
              [
                "02",
                "Customize",
                "Align leather, stitching, branding and packaging.",
              ],
              [
                "03",
                "Approve",
                "Review the sample before bulk production starts.",
              ],
            ].map(([num, title, copy]) => (
              <div
                key={num}
                className="rounded-2xl border border-eco-green-200 bg-white p-6"
              >
                <p className="text-xs font-bold text-eco-brown-600">{num}</p>
                <h3 className="mt-10 font-serif text-2xl text-eco-green-800">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="bg-eco-brown-600 py-16 text-white">
        <div className="container-custom text-center">
          <h2 className="font-serif text-4xl md:text-5xl">
            Ready to build around your brand?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-eco-brown-100">
            Send the model or reference, estimated quantity, destination and the
            changes you want. We will confirm the practical next step.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/products"
              className="rounded-md bg-white px-6 py-3 font-semibold text-eco-brown-800"
            >
              View collection
            </Link>
            <Link
              href="/contact"
              className="rounded-md border border-white/70 px-6 py-3 font-semibold"
            >
              Request a quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
