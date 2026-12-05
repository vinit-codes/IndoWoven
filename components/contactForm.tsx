"use client";

import { useRef, useState } from "react";
import { wallets } from "../lib/wallets";
import { track } from "../lib/analytics";
import Link from "next/link";
import { Check } from "lucide-react";
import { useBuyerState } from "./buyer-state";
import { briefPath } from "../lib/manufacturing-brief";
import { contact } from "../lib/site";
import {
  whatsappEnquiryMessage,
  whatsappPrefillUrl,
} from "../lib/whatsapp-enquiry";

const fieldClass =
  "mt-1 block w-full rounded-md border border-gray-400 px-3 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-eco-green-700";

const optionalDetails = [
  ["website", "Company website", "url", "url"],
  ["delivery", "Target delivery date", "date", "off"],
  ["material", "Material preference", "text", "off"],
  ["colour", "Colour preference", "text", "off"],
  ["branding", "Branding requirements", "text", "off"],
  ["packaging", "Packaging requirements", "text", "off"],
] as const;

const buyerTypes = [
  "Brand",
  "Importer",
  "Distributor",
  "Retailer",
  "Corporate buyer",
  "Other",
];

export default function ContactForm({
  model,
  sample,
  fromBrief = false,
}: {
  model: string;
  sample: boolean;
  fromBrief?: boolean;
}) {
  const buyer = useBuyerState();
  const quote = fromBrief ? buyer.quote : null;
  const started = useRef(false);
  const [longMessage, setLongMessage] = useState("");
  const [status, setStatus] = useState<"" | "prefilled" | "conversation" | "blocked">("");
  const [copyStatus, setCopyStatus] = useState<"" | "copied" | "manual">("");

  function openWhatsApp(url: string, prefilled: boolean) {
    // Keep the form in its original tab and avoid placing the buyer's URL in a trackable link.
    const tab = window.open("about:blank", "_blank");
    if (!tab) {
      setStatus("blocked");
      return;
    }
    tab.opener = null;
    tab.location.replace(url);
    setStatus(prefilled ? "prefilled" : "conversation");
    track("whatsapp_enquiry_opened", {
      enquiry_source: quote ? "brief" : "contact",
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!buyer.ready || (fromBrief && !quote) || !form.reportValidity()) return;
    const fields = new FormData(form);
    const message = whatsappEnquiryMessage(fields, quote?.text);
    const url = whatsappPrefillUrl(message);

    setStatus("");
    setCopyStatus("");
    setLongMessage(url ? "" : message);
    if (url) openWhatsApp(url, true);
  }

  async function copyEnquiry() {
    try {
      await navigator.clipboard.writeText(longMessage);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("manual");
    }
  }

  if (fromBrief && !quote) {
    if (!buyer.ready)
      return (
        <p role="status" className="text-gray-700">
          Preparing your brief handoff.
        </p>
      );
    return (
      <div>
        <p className="text-gray-800">
          No manufacturing brief is attached in this tab. Open the builder to
          review and reattach your requirements.
        </p>
        <Link className="btn-primary mt-4 inline-block" href={briefPath}>
          Open brief builder
        </Link>
        <Link className="ml-4 inline-block py-3 underline" href="/contact">
          Send a regular enquiry
        </Link>
      </div>
    );
  }

  return (
    <form
      method="post"
      onSubmit={handleSubmit}
      onChange={() => {
        setStatus("");
        setLongMessage("");
        setCopyStatus("");
        if (started.current) return;
        started.current = true;
        track("start_quote_form");
      }}
      className="space-y-6"
      aria-label="Sourcing enquiry"
    >
      {quote && (
        <details className="rounded-md border border-eco-green-200 bg-eco-green-50 p-4">
          <summary className="cursor-pointer font-semibold text-eco-green-800">
            <Check size={17} className="mr-1 inline-block" aria-hidden="true" />{" "}
            Manufacturing brief attached. Review what will be sent.
          </summary>
          <pre className="mt-4 whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-sm text-gray-800">
            {quote.text}
          </pre>
          <Link href={briefPath} className="mt-3 inline-block underline">
            Edit the brief in the builder
          </Link>
        </details>
      )}
      {quote?.destination && (
        <p className="text-sm text-eco-green-900">
          Delivery country in your brief: <strong>{quote.destination}</strong>
        </p>
      )}
      <p className="text-sm text-gray-700">
        {quote
          ? "Add the contact details we need to reply. Your brief supplies the rest."
          : "Name, company, email and destination are required."}
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        {(
          [
            ["from_name", "Name", "text", "name", true, 120],
            ["company", "Company name", "text", "organization", true, 150],
            ["from_email", "Business email", "email", "email", true, 254],
            ["phone", "Phone or WhatsApp (optional)", "tel", "tel", false, 40],
            [
              "destination",
              "Delivery country",
              "text",
              "shipping country-name",
              true,
              90,
            ],
          ] as const
        )
          .filter(
            ([name]) =>
              !quote ||
              (name !== "phone" && (name !== "destination" || !quote.destination)),
          )
          .map(([name, label, type, autocomplete, required, maxLength]) => (
            <label
              key={name}
              className="block text-sm font-medium text-eco-green-800"
            >
              {quote && name === "company"
                ? "Company or brand (optional)"
                : label}
              <input
                name={name}
                type={type}
                autoComplete={autocomplete}
                required={required && !(quote && name === "company")}
                maxLength={maxLength}
                pattern={type === "text" && required && !(quote && name === "company") ? ".*\\S.*" : undefined}
                className={fieldClass}
              />
            </label>
          ))}
        {quote ? (
          <input name="request_type" type="hidden" value={sample ? "sample" : "quote"} />
        ) : (
          <>
            <label className="block text-sm font-medium text-eco-green-800">
              Buyer type (optional)
              <select name="buyer_type" className={fieldClass}>
                <option value="">Select buyer type</option>
                {buyerTypes.map((buyer) => (
                  <option key={buyer}>{buyer}</option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-medium text-eco-green-800">
              Wallet model
              <select
                name="wallet_model"
                defaultValue={model}
                className={fieldClass}
              >
                <option value="">Still deciding</option>
                {wallets.map((wallet) => (
                  <option value={wallet.id} key={wallet.id}>
                    {wallet.code} · {wallet.title}
                  </option>
                ))}
                <option value="Custom reference">
                  My own design or reference
                </option>
              </select>
            </label>
            <label className="block text-sm font-medium text-eco-green-800">
              Estimated order quantity (optional)
              <input
                name="quantity"
                type="number"
                min={1}
                max={10000000}
                step={1}
                className={fieldClass}
              />
            </label>
            <label className="block text-sm font-medium text-eco-green-800">
              Enquiry type
              <select
                name="request_type"
                defaultValue={sample ? "sample" : "quote"}
                className={fieldClass}
              >
                <option value="quote">Bulk quotation</option>
                <option value="sample">Sample request</option>
              </select>
            </label>
          </>
        )}
      </div>

      {!quote && (
        <>
          <details className="rounded-lg bg-eco-green-50 p-4">
            <summary className="cursor-pointer font-semibold text-eco-green-800">
              Add material, branding and packing details
            </summary>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              {optionalDetails.map(([name, label, type, autocomplete]) => (
                <label
                  className="block text-sm font-medium text-eco-green-800"
                  key={name}
                >
                  {label}
                  <input
                    type={type}
                    name={name}
                    autoComplete={autocomplete}
                    maxLength={250}
                    className={fieldClass}
                  />
                </label>
              ))}
            </div>
          </details>
          <label className="block text-sm font-medium text-eco-green-800">
            Additional requirements (optional)
            <textarea
              rows={5}
              name="requirements"
              maxLength={2500}
              className={fieldClass}
              placeholder="For example, colour quantities, target deadline or what you want to check in a sample."
            />
          </label>
        </>
      )}
      <div>
        <p id="whatsapp-instructions" className="mb-3 text-sm text-gray-700">
          Your enquiry will open in WhatsApp with all your requirements
          prefilled. Review and send it to our team.
        </p>
        <button
          type="submit"
          disabled={!buyer.ready}
          aria-describedby="whatsapp-instructions"
          className="btn-primary gap-2 disabled:opacity-60"
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="shrink-0"
            aria-hidden="true"
          >
            <path d="M12 3a9 9 0 0 0-7.9 13.3L3 21l4.8-1.2A9 9 0 1 0 12 3Z" />
            <path d="M9 7.8c-.7-.3-1.4.5-1.4 1.3-.2 2.7 2.8 5.9 5.7 6.8 1 .3 2.4 0 2.8-.9.1-.3.2-.7-.2-.9l-1.8-.9c-.4-.2-.6.3-1 .7-.4.5-2.9-1.2-3.2-2.4-.1-.3.9-.8.6-1.4L9.7 8c-.1-.2-.4-.2-.7-.2Z" fill="currentColor" stroke="none" />
          </svg>
          Send Enquiry via WhatsApp
        </button>
      </div>

      {longMessage && (
        <div className="rounded-md border border-eco-green-200 bg-eco-green-50 p-4">
          <p className="mb-3 text-sm text-eco-green-900">
            Your enquiry is too long to prefill reliably. Copy the full text,
            then open WhatsApp and paste it into the conversation.
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn-primary" onClick={copyEnquiry}>
              {quote ? "Copy full brief and enquiry" : "Copy full enquiry"}
            </button>
            <button type="button" className="btn-secondary" onClick={() => openWhatsApp(contact.whatsapp, false)}>
              Open WhatsApp
            </button>
          </div>
          <p role="status" className="mt-2 text-sm text-eco-green-900">
            {copyStatus === "copied" && "Full enquiry copied. Paste it into WhatsApp."}
            {copyStatus === "manual" && "Select and copy the full text below."}
          </p>
          <details className="mt-2" open={copyStatus === "manual" || undefined}>
            <summary className="cursor-pointer text-sm underline">View full text</summary>
            <textarea
              aria-label="Full WhatsApp enquiry"
              className={fieldClass}
              rows={8}
              readOnly
              value={longMessage}
              onFocus={(event) => event.currentTarget.select()}
            />
          </details>
        </div>
      )}
      <p role="status" className="text-sm text-eco-green-800">
        {status === "prefilled" &&
          "Your enquiry is ready in WhatsApp. Press Send to share it with our team."}
        {status === "conversation" &&
          "WhatsApp opened. Paste the complete enquiry, then press Send."}
      </p>
      {status === "blocked" && (
        <p role="alert" className="text-sm text-red-800">
          Your browser blocked the WhatsApp tab. Allow pop-ups for IndoWoven and try again.
          Your enquiry is still here.
        </p>
      )}
    </form>
  );
}
