import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full relative py-16 md:py-20 overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/cover.webp"
            alt="Premium Leather Wallets Export - India's Most Trusted B2B Supplier"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="container-custom relative z-10 grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6 text-white">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
              Premium Leather Wallets for Global B2B Export &mdash; Direct from India&apos;s Trusted Manufacturer
            </h1>
            <p className="text-lg md:text-xl text-gray-100">
              High-quality, customizable leather wallets perfect for retailers, distributors, and premium brands across SA, UK, Europe, GCC, Australia, Japan, and South Korea.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/products"
                className="btn-primary text-center w-full sm:w-auto"
              >
                View Bulk Export Catalog
              </Link>
              <Link
                href="/contact"
                className="bg-white/20 backdrop-blur hover:bg-white/30 text-white px-6 py-3 rounded-lg font-semibold transition-colors text-center w-full sm:w-auto border border-white/50"
              >
                Request Sample
              </Link>
            </div>
            <div className="flex flex-col space-y-2 text-sm md:text-base">
              <p className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Minimum Order: 500 units (Flexible MOQ negotiable)
              </p>
              <p className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Customization Available: Logo, Color, Size, Branding
              </p>
              <p className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                30-45 Days Lead Time | Global Shipping Available
              </p>
            </div>
          </div>
          <div className="hidden md:block relative h-80 md:h-96 lg:h-[30rem] rounded-lg overflow-hidden"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-16 md:py-20 bg-white">
        <div className="container-custom">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12 text-eco-green-800">
            Why International Buyers Trust IndoWoven
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
            <div className="bg-eco-green-50 p-6 md:p-8 rounded-xl shadow-sm">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-eco-green-500 rounded-full flex items-center justify-center mb-4 md:mb-6">
                <svg className="h-6 w-6 md:h-8 md:w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3 text-eco-green-800">
                Premium Full-Grain Leather
              </h3>
              <p className="text-eco-green-700 text-sm md:text-base">
                Sourced from certified tanneries with international quality standards. Each wallet is crafted for durability and luxury feel that justifies premium pricing in your market.
              </p>
            </div>

            <div className="bg-eco-brown-50 p-6 md:p-8 rounded-xl shadow-sm">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-eco-brown-500 rounded-full flex items-center justify-center mb-4 md:mb-6">
                <svg className="h-6 w-6 md:h-8 md:w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3 text-eco-brown-800">
                Fast Turnaround at Scale
              </h3>
              <p className="text-eco-brown-700 text-sm md:text-base">
                Minimum 500 units with flexible MOQ for established partners. Consistent 30-45 day lead time for bulk orders. Expedited options available for premium rush orders.
              </p>
            </div>

            <div className="bg-eco-blue-50 p-6 md:p-8 rounded-xl shadow-sm">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-eco-blue-500 rounded-full flex items-center justify-center mb-4 md:mb-6">
                <svg className="h-6 w-6 md:h-8 md:w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3 text-eco-blue-800">
                Competitive Wholesale Pricing
              </h3>
              <p className="text-eco-blue-700 text-sm md:text-base">
                Direct factory pricing with no middlemen markup. Volume discounts for 500+ units. Transparent cost breakdowns and no hidden charges for shipping or customization.
              </p>
            </div>

            <div className="bg-amber-50 p-6 md:p-8 rounded-xl shadow-sm">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-amber-500 rounded-full flex items-center justify-center mb-4 md:mb-6">
                <svg className="h-6 w-6 md:h-8 md:w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3v-6" />
                </svg>
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3 text-amber-800">
                Hassle-Free Global Logistics
              </h3>
              <p className="text-amber-700 text-sm md:text-base">
                FOB/CIF shipping to SA, UK, Europe, GCC, Australia, Japan, South Korea. DDP options available. Full documentation support for customs clearance and compliance.
              </p>
            </div>

            <div className="bg-rose-50 p-6 md:p-8 rounded-xl shadow-sm">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-rose-500 rounded-full flex items-center justify-center mb-4 md:mb-6">
                <svg className="h-6 w-6 md:h-8 md:w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h-2m0 0H10m2 0h2m-6 4h12a2 2 0 01-2 2H8a2 2 0 01-2-2zm0 0V8a1 1 0 011-1h10a1 1 0 011 1v8a1 1 0 01-1 1H9a1 1 0 01-1-1z" />
                </svg>
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3 text-rose-800">
                Unlimited Customization
              </h3>
              <p className="text-rose-700 text-sm md:text-base">
                Custom colors, embossing, packaging, and branding options. Design consultation included. Private label support for retailers building their own brand.
              </p>
            </div>

            <div className="bg-violet-50 p-6 md:p-8 rounded-xl shadow-sm">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-violet-500 rounded-full flex items-center justify-center mb-4 md:mb-6">
                <svg className="h-6 w-6 md:h-8 md:w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m7 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3 text-violet-800">
                Certified & Compliant
              </h3>
              <p className="text-violet-700 text-sm md:text-base">
                ISO 9001 certified manufacturing. REACH and OEKO-TEX compliant materials. Full traceability and quality certificates provided for B2B transparency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-16 md:py-20 bg-eco-brown-600 text-white">
        <div className="container-custom text-center px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">
            Let’s Take Your Brand Global, Sustainably
          </h2>
          <p className="text-base md:text-xl mb-6 md:mb-8 max-w-3xl mx-auto">
            Join retailers and distributors from UK, Europe, Australia, GCC, Japan, South Korea, and SA who are already profiting from our premium leather wallets. 
            
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="bg-white text-eco-brown-800 px-6 py-3 rounded-md hover:bg-eco-brown-100 transition-colors duration-300 text-center w-full sm:w-auto"
            >
              View Export Catalog
            </Link>
            <Link
              href="/contact"
              className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-md hover:bg-white hover:text-eco-brown-800 transition-colors duration-300 text-center w-full sm:w-auto"
            >
              Get a Quotation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
