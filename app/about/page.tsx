import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  const TEAM = [
    {
      name: "Dr. Md. Ehtesham Hasan",
      role: "Strategic Leadership & Product Innovation",
      desc: "Ph.D. in Mechanical Engineering from IIT (ISM) Dhanbad. Leading product development with expertise in manufacturing optimization, quality standards, and leather craftsmanship. Drives innovation in sustainable leather wallet production for global markets.",
      img: "/images/ehetsam.jpeg",
    },
    {
      name: "Shahid Nezam",
      role: "Finance, Compliance & International Trade",
      desc: "10+ years experience in GCC finance and international B2B operations. Expert in export documentation, VAT compliance, and multi-currency transactions. Ensures seamless financial operations for global distributors.",
      img: "/images/Shahid Nezam.jpg",
    },
    {
      name: "Vineeth Kundu",
      role: "Global Marketing & Brand Strategy",
      desc: "Specializes in international market positioning and B2B brand development. Drives market penetration in UK, Europe, GCC, Australia, Japan, and South Korea through strategic digital presence.",
      img: "/images/Vineeth kundu.webp",
    },
    {
      name: "Md Arquam Sayeed",
      role: "Export Operations & Client Relations",
      desc: "Manages end-to-end export logistics, client engagement, and supply chain coordination. Expert in handling bulk orders, customs documentation, and building long-term partnerships with international retailers.",
      img: "/images/Arquam.jpg",
    },
  ];

  return (
    <div className="container-custom py-10 px-4 md:px-8 text-eco-green-800">
      {/* Hero Section */}
      <section className="mb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
          Premium Leather Wallets.{" "}
          <span className="text-eco-green-600">Trusted Globally.</span>
        </h1>
        <p className="text-lg md:text-xl text-eco-green-700 max-w-3xl mx-auto">
          IndoWoven is your direct-source partner for high-quality leather
          wallets at wholesale prices. From India to the world — serving
          importers, retailers, and distributors across SA, UK, Europe, GCC,
          Australia, Japan, and South Korea.
        </p>
        <div className="mt-8 relative w-full h-[300px] sm:h-[400px] md:h-[500px] rounded-xl overflow-hidden shadow-xl">
          <Image
            src="/images/cover.webp"
            alt="Premium Leather Wallets Export - IndoWoven"
            fill
            className="object-cover"
          />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mb-20 max-w-4xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">
          Why Importers Choose IndoWoven
        </h2>
        <p className="text-md md:text-lg leading-relaxed text-eco-green-700">
          We&apos;re not just a manufacturer — we&apos;re your wholesale
          partner. With zero first-deal pressure, transparent pricing, certified
          materials, and dedicated support for bulk orders, we help you build a
          profitable leather wallet business in your market. Our wallets are
          designed for retailers who demand premium quality at competitive
          wholesale rates.
        </p>
      </section>

      {/* Team Section */}
      <section className="mb-20">
        <h2 className="text-center text-2xl md:text-3xl font-bold mb-10">
          Leadership Team
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {TEAM.map(({ name, role, desc, img }, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 text-center p-6"
            >
              <div className="w-28 h-28 mx-auto relative mb-4">
                <Image
                  src={img}
                  alt={name}
                  fill
                  className="object-cover rounded-full border-4 border-eco-green-200"
                />
              </div>
              <h3 className="text-lg font-bold text-eco-green-800">{name}</h3>
              <p className="text-sm text-eco-green-600 font-medium mb-2">
                {role}
              </p>
              <p className="text-sm text-eco-green-700">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="mb-20 grid md:grid-cols-3 gap-6 text-center">
        {[
          {
            title: "💎 Premium Full-Grain Leather",
            desc: "Ethically sourced from certified tanneries. Every wallet meets international quality standards with guaranteed durability.",
          },
          {
            title: "💰 Wholesale Advantage",
            desc: "Direct factory pricing with no middlemen. Volume discounts for 500+ units. Transparent cost breakdowns with zero hidden charges.",
          },
          {
            title: "🌍 Global Export Ready",
            desc: "Certified documentation, customs support, and logistics coordination for SA, UK, Europe, GCC, Australia, Japan, and South Korea.",
          },
        ].map(({ title, desc }, i) => (
          <div
            key={i}
            className="bg-eco-green-50 p-6 rounded-lg shadow hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold mb-2">{title}</h3>
            <p className="text-eco-green-700 text-sm">{desc}</p>
          </div>
        ))}
      </section>

      {/* Our Commitment */}
      <section className="mb-20 bg-eco-green-100 p-8 rounded-2xl shadow-lg text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Our Commitment to You
        </h2>
        <p className="text-md md:text-lg max-w-3xl mx-auto text-eco-green-800">
          Fresh to the export market, but laser-focused on building trust. We
          prioritize:
          <br />
          <strong className="text-eco-green-700">
            Quality over shortcuts. Transparency over promises. Reliability over
            hype.
          </strong>
        </p>
      </section>

      {/* How We Serve You */}
      <section className="mb-20">
        <h2 className="text-center text-2xl md:text-3xl font-bold mb-8">
          Your Import Journey With Us
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            [
              "📋 Consultation",
              "Understand your market needs, volume, and customization requirements.",
            ],
            [
              "🎨 Design & Sampling",
              "Create samples matching your brand specifications. Revisions until perfect.",
            ],
            [
              "✅ Production",
              "500+ unit minimum with ISO 9001 certified manufacturing. Regular quality checks.",
            ],
            [
              "🚢 Delivery",
              "Door-to-door shipping with full documentation. 30-45 day standard lead time.",
            ],
          ].map(([title, desc], i) => (
            <div
              key={i}
              className="bg-white border border-eco-green-200 rounded-lg p-6 shadow hover:shadow-md transition"
            >
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-sm text-eco-green-700">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Target Markets */}
      <section className="mb-20">
        <h2 className="text-center text-2xl md:text-3xl font-bold mb-8">
          Serving Global Markets
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            "🇬🇧 United Kingdom",
            "🇪🇺 Europe (EU/EFTA)",
            "🇸🇦 Saudi Arabia & GCC",
            "🇦🇺 Australia",
            "🇯🇵 Japan",
            "🇰🇷 South Korea",
            "🇿🇦 South Africa",
            "🌍 Other High-Potential Markets",
          ].map((region, i) => (
            <div key={i} className="bg-eco-brown-50 p-4 rounded-lg text-center">
              <p className="font-semibold text-eco-green-800">{region}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats/Trust Builders */}
      <section className="mb-20 grid md:grid-cols-3 gap-8">
        {[
          { number: "5", label: "Premium Wallet Styles" },
          { number: "500+", label: "Minimum Order (Scalable)" },
          { number: "30-45", label: "Days Lead Time" },
          { number: "ISO 9001", label: "Certified Production" },
          { number: "7", label: "Major Markets Served" },
          { number: "100%", label: "Transparent Pricing" },
        ].map(({ number, label }, i) => (
          <div key={i} className="text-center">
            <p className="text-4xl md:text-5xl font-bold text-eco-brown-600">
              {number}
            </p>
            <p className="text-eco-green-700 font-medium mt-2">{label}</p>
          </div>
        ))}
      </section>

      {/* Final CTA */}
      <section className="text-center bg-eco-green-700 text-white py-12 px-6 rounded-xl">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Ready to Import Premium Leather Wallets?
        </h2>
        <p className="text-md md:text-lg mb-6 max-w-xl mx-auto">
          Let&apos;s discuss your bulk order requirements and build your wallet
          business with India&apos;s most reliable wholesale partner.
        </p>
        <Link
          href="/contact"
          className="inline-block bg-white text-eco-green-700 font-medium px-6 py-3 rounded-md hover:bg-eco-green-100 transition"
        >
          Start Your First Order →
        </Link>
      </section>
    </div>
  );
}
