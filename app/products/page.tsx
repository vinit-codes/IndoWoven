import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { wallets } from "../../lib/wallets";

export default function ProductsPage() {
  return (
    <div className="bg-eco-brown-50">
      {/* Collection introduction */}
      <section className="bg-eco-green-900 py-16 text-white md:py-20">
        <div className="container-custom">
          <p className="text-xs font-bold tracking-[.2em] text-eco-brown-300">
            PRIVATE-LABEL COLLECTION
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-tight md:text-6xl">
            Bifold wallets built as a starting point for your brand.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-eco-green-100">
            Choose a model, then align leather, colors, branding, packaging and
            the commercial details around your project.
          </p>
        </div>
      </section>

      {/* Product catalogue */}
      <section className="container-custom py-16 md:py-20">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-[.2em] text-eco-brown-600">
              WALLET MODELS
            </p>
            <h2 className="mt-2 font-serif text-4xl text-eco-green-800">
              Find your starting point.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-gray-600">
            No public price list—MOQ and quotations depend on the model,
            customization, packaging and destination.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {wallets.map((wallet) => (
            <Link
              key={wallet.id}
              href={`/products/${wallet.id}`}
              className="group overflow-hidden rounded-2xl border border-eco-brown-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] bg-eco-brown-100 p-3">
                <Image
                  src={wallet.images[0]}
                  alt={wallet.title}
                  fill
                  className="object-contain transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-bold tracking-[.16em] text-eco-brown-600">
                  MODEL {wallet.code} · {wallet.category}
                </p>
                <h2 className="mt-2 font-serif text-3xl text-eco-green-800">
                  {wallet.title}
                </h2>
                <p className="mt-2 text-sm font-medium text-eco-brown-700">
                  {wallet.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-gray-600">
                  {wallet.description}
                </p>
                <dl className="mt-5 space-y-2 border-t border-eco-brown-100 pt-4">
                  {wallet.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-3 text-xs"
                    >
                      <dt className="font-semibold text-eco-green-800">
                        {spec.label}
                      </dt>
                      <dd className="text-gray-600">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-eco-green-700">
                  View specifications <ArrowRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Custom product enquiry */}
      <section className="container-custom pb-20">
        <div className="rounded-2xl bg-eco-brown-600 px-7 py-10 text-center text-white md:px-12">
          <h2 className="font-serif text-3xl">
            Need a model developed around your own brief?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-eco-brown-100">
            Send a reference, your estimated quantity and destination.
            We&apos;ll help identify the right development path.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-md bg-white px-6 py-3 font-semibold text-eco-brown-800"
          >
            Discuss your requirement
          </Link>
        </div>
      </section>
    </div>
  );
}
