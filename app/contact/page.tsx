import Link from "next/link";
import ContactForm from "../../components/contactForm";
import { contact, pageMetadata } from "../../lib/site";
import { wallets } from "../../lib/wallets";

export const metadata = pageMetadata(
  "/contact",
  "Request a Bulk Leather Wallet Quote or Sample | IndoWoven",
  "Send a wholesale, private-label or custom leather wallet enquiry. Share your model, quantities, destination, branding and sampling requirements.",
);

const questions = [
  [
    "How is minimum order quantity determined?",
    "It depends on the model, colour split, materials, branding and packaging. List quantities per SKU so the team can assess the project.",
  ],
  [
    "Can I request a sample?",
    "Select Sample request and describe what you need to approve. Ask the team to confirm applicable costs, revisions and delivery before you order a sample.",
  ],
  [
    "How do I confirm delivery and commercial terms?",
    "Share your destination and target date. Confirm lead time, documents, payment and shipping responsibilities during quotation.",
  ],
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{
    model?: string | string[];
    intent?: string | string[];
    from?: string | string[];
  }>;
}) {
  const { model, intent, from } = await searchParams;
  const fromBrief = from === "brief";
  const preselected = wallets.find((wallet) => model === wallet.id);
  const sample = intent === "sample";

  return (
    <div className="container-custom py-10 md:py-14">
      <h1 className="font-serif text-4xl text-eco-green-800 md:text-5xl">
        {fromBrief
          ? "Send your manufacturing brief"
          : sample
            ? "Request a leather wallet sample"
            : "Request a bulk leather wallet quote"}
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-eco-green-700">
        {fromBrief
          ? "Review your attachment and tell us where to reply."
          : "Tell us what you plan to source. A model, quantity and delivery destination help us understand the enquiry."}
      </p>
      <div className="mt-8 grid gap-8 md:grid-cols-[2fr_1fr]">
        <div className="rounded-lg border border-eco-brown-200 bg-[#fffcf7] p-4 md:p-7">
          <ContactForm
            key={`${preselected?.id ?? ""}:${sample}:${fromBrief}`}
            model={preselected?.id ?? ""}
            sample={sample}
            fromBrief={fromBrief}
          />
        </div>
        <aside className="space-y-6">
          <div className="rounded-xl bg-eco-green-50 p-6">
            <h2 className="font-serif text-2xl text-eco-green-800">
              Contact IndoWoven
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-eco-green-800">
              <li>Kolkata, India</li>
              <li>
                <a className="underline" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              </li>
              <li>
                <a className="underline" href={`tel:${contact.phone}`}>
                  {contact.phoneLabel}
                </a>
              </li>
              <li>
                <a className="underline" href={contact.whatsapp}>
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
          <div className="rounded-xl bg-eco-brown-100 p-6">
            <h2 className="font-serif text-2xl text-eco-green-800">
              Prepare your brief
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-700">
              Use the{" "}
              <Link className="underline" href="/resources/rfq-checklist">
                RFQ checklist
              </Link>{" "}
              to organize your specifications and commercial questions.
            </p>
          </div>
        </aside>
      </div>
      {!fromBrief && (
        <section className="mt-12">
          <h2 className="font-serif text-3xl text-eco-green-800">
            Bulk enquiry questions
          </h2>
          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            {questions.map(([question, answer]) => (
              <div key={question} className="rounded-xl bg-white p-5">
                <h3 className="font-semibold text-eco-green-800">{question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-700">
                  {answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
