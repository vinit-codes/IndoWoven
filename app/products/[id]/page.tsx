"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { wallets } from "../../../lib/wallets";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const product = wallets.find((wallet) => wallet.id === id);
  const [selectedImage, setSelectedImage] = useState(0);

  // Keep invalid product URLs useful by providing a route back to the catalogue.
  if (!product)
    return (
      <div className="container-custom py-24 text-center">
        <h1 className="font-serif text-4xl text-eco-green-800">
          Model not found
        </h1>
        <Link href="/products" className="btn-primary mt-6 inline-block">
          Back to collection
        </Link>
      </div>
    );
  return (
    <div>
      {/* Catalogue navigation */}
      <section className="border-b border-eco-brown-200 bg-eco-brown-50">
        <div className="container-custom py-4">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-eco-green-700"
          >
            <ArrowLeft size={16} /> Back to collection
          </Link>
        </div>
      </section>

      {/* Product gallery, specifications, and enquiry actions */}
      <section className="container-custom grid gap-10 py-12 lg:grid-cols-2 lg:py-20">
        <div>
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-eco-brown-50 p-4">
            <Image
              src={product.images[selectedImage]}
              alt={product.title}
              fill
              priority
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
            {product.images.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setSelectedImage(index)}
                className={`relative aspect-square w-full overflow-hidden rounded-lg border-2 ${index === selectedImage ? "border-eco-green-600" : "border-eco-brown-200"}`}
                aria-label={`View ${product.title} image ${index + 1}`}
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  className="object-contain"
                  sizes="80px"
                />
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-xs font-bold tracking-[.2em] text-eco-brown-600">
            MODEL {product.code} · TOP-GRAIN LEATHER
          </p>
          <h1 className="mt-4 font-serif text-5xl leading-none text-eco-green-800 md:text-6xl">
            {product.title}
          </h1>
          <p className="mt-4 text-sm font-bold tracking-[.12em] text-eco-brown-700">
            {product.tagline.toUpperCase()}
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600">
            {product.description}
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {product.specs.map((spec) => (
              <div
                key={spec.label}
                className="rounded-xl border border-eco-green-100 bg-eco-green-50 p-4"
              >
                <p className="text-[10px] font-bold tracking-[.12em] text-eco-brown-600">
                  {spec.label.toUpperCase()}
                </p>
                <p className="mt-2 text-sm font-semibold text-eco-green-800">
                  {spec.value}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-7 rounded-xl bg-eco-green-900 p-5 text-white">
            <p className="font-semibold">
              Flexible Minimum Order Quantity (MOQ)
            </p>
            <p className="mt-1 text-sm leading-relaxed text-eco-green-100">
              Confirmed according to this model, branding, customization and
              packaging. Trial-to-scale quantities can be discussed.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://wa.me/918102294842"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Request quote for {product.code}
            </a>
            <Link href="/contact" className="btn-secondary">
              Customize this model
            </Link>
          </div>
        </div>
      </section>

      {/* Private-label customization options */}
      <section className="bg-eco-green-50 py-16">
        <div className="container-custom grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs font-bold tracking-[.2em] text-eco-brown-600">
              PRODUCT REFERENCE
            </p>
            <h2 className="mt-3 font-serif text-4xl text-eco-green-800">
              Use the model as a starting point.
            </h2>
            <p className="mt-4 leading-relaxed text-gray-600">
              Final production requirements are aligned during quotation and
              sample approval. Measurements are reference points for the design
              conversation.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-7">
            <p className="text-sm font-semibold text-eco-green-800">
              Private-label options
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                "Logo embossing or debossing",
                "Leather color",
                "Stitching color",
                "Internal layout",
                "Card-slot configuration",
                "Packaging",
              ].map((item) => (
                <p
                  key={item}
                  className="flex items-center gap-2 text-sm text-gray-600"
                >
                  <Check size={16} className="text-eco-brown-600" />
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
