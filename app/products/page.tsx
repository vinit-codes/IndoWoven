"use client";

import { useState } from "react";
import ProductCard from "../../components/productCard";

// Updated product data - Premium Leather Wallets
const PRODUCTS = [
  {
    id: "1",
    title: "Classic Full-Grain Leather Wallet - Green",
    description: "Premium full-grain leather wallet crafted for durability and luxury. Features hand-stitched construction with genuine leather accents. RFID-blocking technology. Perfect for high-end retail markets. Minimum order: 500 units.",
    price: 4.50,
    image: "/images/green3.webp",
    category: "Leather Wallets",
    tags: ["Premium", "Full-Grain", "RFID-Block"],
  },
  {
    id: "2",
    title: "Bifold Premium Leather Wallet - Brown",
    description: "Sophisticated bifold wallet in natural leather. Multiple card slots with money compartment. Embossing available for branding. EU market standard compliance. MOQ: 500 units with 30-day turnaround.",
    price: 5.20,
    image: "/images/smallbrown1.webp",
    category: "Leather Wallets",
    tags: ["Premium", "Bifold", "Customizable"],
  },

  {
    id: "3",
    title: "Compact Travel Wallet - Black",
    description: "Slim-profile leather wallet ideal for minimalist travelers. Premium finish with genuine leather. Custom color and logo embossing available. Perfect for corporate gifting programs.",
    price: 3.80,
    image: "/images/blacksmall1.webp",
    category: "Leather Wallets",
    tags: ["Premium", "Slim", "Travel-Friendly"],
  },
  {
    id: "4",
    title: "Premium Leather Cardholder - Brown",
    description: "Luxury cardholder in cognac brown leather with metal accents. Holds up to 12 cards with RFID protection. Ideal for luxury market positioning. Bulk customization available.",
    price: 2.90,
    image: "/images/bigbrown1.webp",
    category: "Leather Wallets",
    tags: ["Premium", "Cardholder", "Luxury"],
  },
  {
    id: "6",
    title: "Executive Leather Wallet - Black",
    description: "Top-tier executive wallet in genuine Italian leather. Double-stitched seams, genuine metal hardware. Premium box packaging included. Customization for corporate clients. MOQ: 500 units.",
    price: 6.50,
    image: "/images/blackbig1.webp",
    category: "Leather Wallets",
    tags: ["Premium", "Executive", "Italian"],
  },
];

export default function ProductsPage() {
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = PRODUCTS.filter((product) => {
    if (categoryFilter && product.category !== categoryFilter) return false;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    return true;
  });

  return (
    <section className="px-4 md:px-6 py-10 md:py-16 bg-eco-green-50">
      <div className="max-w-7xl mx-auto">
        {/* Headline */}
        <header className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-bold text-eco-green-800">
            Minimum Order Quantity: 500 Units - Wholesale Leather Wallets 
          </h1>
          <p className="mt-3 text-md md:text-lg text-eco-green-700 max-w-2xl mx-auto">
            Premium leather wallets for global distributors and retailers. Direct factory pricing with
            customization available. Served with fully documented certifications and
            full logistics support for UK, Europe, GCC, Australia, Japan, South Korea,
            and South Africa.
          </p>
        </header>

        {/* Filters + Search */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-10">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {[
              { label: "All", value: null },
              { label: "All Wallets", value: "Leather Wallets" },
              { label: "Full-Grain Leather", value: "Full-Grain" },
              { label: "Slim & Travel", value: "Slim" },
              { label: "Executive", value: "Executive" },
              { label: "Cardholders", value: "Cardholder" },
              { label: "RFID Protected", value: "RFID" },
            ].map(({ label, value }) => (
              <button
                key={label}
                onClick={() => setCategoryFilter(value)}
                className={`px-4 py-2 text-sm font-medium rounded-lg border transition-colors ${
                  categoryFilter === value
                    ? "bg-eco-green-600 text-white border-eco-green-600"
                    : "bg-white text-eco-green-800 border-eco-green-200 hover:bg-eco-green-100"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="w-full lg:w-auto">
            <input
              type="text"
              placeholder="Search by name, tags, or type..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full lg:w-80 px-4 py-2 rounded-lg border border-eco-green-300 text-sm focus:outline-none focus:ring-2 focus:ring-eco-green-500"
            />
          </div>
        </div>

        {/* Products */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                title={product.title}
                description={product.description}
                image={product.image}
                category={product.category}
                tags={product.tags}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No products match your filters. Try a different search or
              category.
            </p>
            <button
              onClick={() => {
                setCategoryFilter(null);
                setSearchQuery("");
              }}
              className="mt-6 px-5 py-2 text-sm font-medium bg-eco-green-600 text-white rounded-md hover:bg-eco-green-700"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* CTA */}
        <div className="mt-16 bg-eco-brown-100 rounded-2xl p-8 md:p-12 text-center shadow-inner">
          <h2 className="text-2xl md:text-3xl font-bold text-eco-brown-800 mb-4">
            Ready to Place Your First Order?
          </h2>
          <p className="text-md md:text-lg text-eco-brown-700 mb-6 max-w-2xl mx-auto">
            Get volume pricing, customization options, and expert guidance. Our team is ready to support
            brand’s vibe. From materials to branding—we’ll handle everything
            
          </p>
          <a
            href="/contact"
            className="inline-block px-6 py-3 bg-eco-brown-700 text-white font-semibold rounded-lg hover:bg-eco-brown-800 transition"
          >
            Get a Quotation Now
          </a>
        </div>
      </div>
    </section>
  );
}
