import ContactForm from "../../components/contactForm";

export default function ContactPage() {
  return (
    <div className="container-custom py-8 md:py-12 px-4 md:px-6">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-eco-green-800 mb-2">
        Get Your Bulk Leather Wallet Quote
      </h1>
      <p className="text-sm md:text-base text-eco-green-700 mb-6 md:mb-8 max-w-3xl">
        Planning to import premium leather wallets? Our team is ready to provide
        volume pricing, customization options, and full logistics support. Fill
        out the form below and we&apos;ll respond within 24 hours with a
        detailed quotation.
      </p>

      <div className="grid md:grid-cols-3 gap-6 md:gap-12">
        <div className="md:col-span-2">
          <div className="bg-white rounded-xl shadow-sm p-5 md:p-8">
            <h2 className="text-lg md:text-xl font-semibold text-eco-green-800 mb-4 md:mb-6">
              Request Your Quotation
            </h2>
            <ContactForm />
          </div>
        </div>

        <div>
          <div className="bg-eco-green-50 rounded-xl p-5 md:p-8 mb-6 md:mb-8">
            <h2 className="text-lg md:text-xl font-semibold text-eco-green-800 mb-4 md:mb-6">
              Contact Information
            </h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="text-eco-green-600 mt-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-eco-green-700">
                    Location
                  </h4>
                  <p className="text-sm text-gray-600">Kolkata, India</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Leading leather manufacturing hub
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="text-eco-green-600 mt-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-eco-green-700">
                    Email
                  </h4>
                  <p className="text-sm text-gray-600">exports@indowoven.com</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Responses within 24 hours
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="text-eco-green-600 mt-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-eco-green-700">
                    WhatsApp / Call
                  </h4>
                  <p className="text-sm text-gray-600">+91 8102294842</p>
                  <p className="text-xs text-gray-500 mt-1">
                    For quick queries
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-eco-brown-100 rounded-xl p-5 md:p-8">
            <h3 className="text-lg font-semibold text-eco-brown-800 mb-3">
              Quick Facts
            </h3>
            <ul className="space-y-2 text-sm text-eco-brown-800">
              <li className="flex items-start gap-2">
                <span className="text-eco-brown-600 font-bold">✓</span>
                <span>Minimum Order: 500 units</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-eco-brown-600 font-bold">✓</span>
                <span>Lead Time: 30-45 days</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-eco-brown-600 font-bold">✓</span>
                <span>Customization: Available</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-eco-brown-600 font-bold">✓</span>
                <span>Shipping: Global</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-eco-brown-600 font-bold">✓</span>
                <span>ISO 9001 Certified</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* FAQs */}
      <div className="mt-8 md:mt-12">
        <h2 className="text-xl md:text-2xl font-semibold text-eco-green-800 mb-4 md:mb-6">
          Bulk Import FAQs
        </h2>
        <div className="space-y-4 md:space-y-6">
          {[
            {
              question: "What is the minimum order quantity?",
              answer:
                "Our minimum order is 500 units per wallet style. For established partners with repeat orders, we offer flexible MOQ negotiations. This ensures wholesale pricing and consistent quality control.",
            },
            {
              question: "What is the lead time for bulk orders?",
              answer:
                "Standard production time is 30-45 days from order confirmation. This includes quality checks, packaging, and documentation. Expedited options available for premium rush orders with additional surcharge.",
            },
            {
              question: "Do you provide samples before bulk production?",
              answer:
                "Yes. We provide one complimentary sample for design verification. Additional samples are charged at cost. Sample approval required before production begins to ensure your complete satisfaction.",
            },
            {
              question: "What customization options are available?",
              answer:
                "Full customization available: color selection, logo embossing, personalized packaging, metal hardware options, lining materials. Custom design consultation included with all bulk orders.",
            },
            {
              question: "What are your payment terms?",
              answer:
                "We accept 40% advance payment with order confirmation, 60% before shipment. Bank transfer, LC, or PayPal available. Established buyers may qualify for NET 30 terms.",
            },
            {
              question: "Do you handle shipping and customs documentation?",
              answer:
                "Yes. We manage FOB/CIF shipping to your destination and provide full customs documentation. DDP options available. We handle all export compliance for hassle-free imports.",
            },
            {
              question: "Are your wallets certified?",
              answer:
                "Yes. ISO 9001 certified manufacturing. All leather is REACH compliant and OEKO-TEX certified. Full traceability documentation provided for B2B transparency.",
            },
            {
              question: "What markets do you serve?",
              answer:
                "We actively serve UK, Europe, GCC countries, Australia, Japan, South Korea, and South Africa. Flexible payment and logistics options customized for each region.",
            },
          ].map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm p-4 md:p-6"
            >
              <h3 className="text-base md:text-lg font-medium text-eco-green-800 mb-1 md:mb-2">
                {faq.question}
              </h3>
              <p className="text-eco-green-700 text-sm md:text-base">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Trust Signals */}
      <div className="mt-12 bg-gradient-to-r from-eco-green-50 to-eco-brown-50 rounded-2xl p-8 md:p-12">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-eco-green-800 mb-8">
          Why Importers Trust IndoWoven
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl mb-2">🏭</div>
            <h3 className="font-semibold text-eco-green-800 mb-2">
              Direct Factory
            </h3>
            <p className="text-sm text-eco-green-700">
              No middlemen. Direct manufacturing partnership means competitive
              pricing and quality control.
            </p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">📋</div>
            <h3 className="font-semibold text-eco-green-800 mb-2">
              Transparent Process
            </h3>
            <p className="text-sm text-eco-green-700">
              Clear pricing, documented timelines, and regular progress updates
              throughout production.
            </p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🌍</div>
            <h3 className="font-semibold text-eco-green-800 mb-2">
              Global Support
            </h3>
            <p className="text-sm text-eco-green-700">
              Dedicated team for international logistics, customs, and ongoing
              client relationships.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
