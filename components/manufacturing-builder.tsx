"use client";

import Link from "next/link";
import Image from "next/image";
import { Check } from "lucide-react";
import { Plate, DetailDisclosure } from "./editorial-visuals";
import { VisualOptions } from "./visual-options";
import { materialOptions } from "./material-picker";
import { walletInteriors, walletDistinctions } from "../lib/wallet-visuals";
import {
  brandingMethods,
  logoPositions,
  visualGuide,
} from "../lib/visual-guide";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { track } from "../lib/analytics";
import {
  briefDisclaimer,
  briefFields,
  briefText,
  briefVersion,
  emptyBrief,
  formatBrief,
  makeBriefSections,
  maxOrderQuantity,
  quantityIssue,
  stages,
  withBrandingMethod,
  withLogoRequirement,
  type Brief,
  type BriefTextField,
} from "../lib/manufacturing-brief";
import { readMaterial } from "../lib/material-library";
import { wallets } from "../lib/wallets";
import { useBuyerState } from "./buyer-state";
import PrintAction from "./print-action";

const fieldStyle =
  "mt-1 block w-full rounded-md border border-gray-400 bg-white px-3 py-2 text-gray-900";
const numberHint = `Enter a whole number up to ${maxOrderQuantity.toLocaleString("en-US")}, or leave blank.`;

function OptionField({
  label,
  value,
  choices,
  onChange,
}: {
  label: string;
  value: string;
  choices: [string, string][];
  onChange: (value: string) => void;
}) {
  return (
    <label className="block text-sm font-semibold text-eco-green-800">
      {label}
      <select
        className={fieldStyle}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">Unknown or undecided</option>
        {choices.map(([key, text]) => (
          <option key={key} value={key}>
            {text}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function ManufacturingBuilder() {
  const buyer = useBuyerState();
  const router = useRouter();
  const brief = buyer.draft ?? emptyBrief(buyer.shortlist, buyer.material);
  const [step, setStep] = useState(0);
  const [generated, setGenerated] = useState("");
  const [issue, setIssue] = useState("");
  const [copyState, setCopyState] = useState<"" | "copied" | "select">("");
  const heading = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);
  const completed = useRef(false);
  const sections = step === 4 ? makeBriefSections(brief) : [];
  const text = step === 4 ? formatBrief(sections, generated) : "";
  const modelCount = brief.modelIds.length;
  const selectedWallets = wallets.filter(({ id }) =>
    brief.modelIds.includes(id),
  );
  const setText = (name: BriefTextField, value: string) =>
    update({ fields: { ...brief.fields, [name]: briefText(name, value) } });

  function start() {
    if (started.current) return;
    started.current = true;
    track("rfq_builder_started", { model_count: modelCount });
  }

  function update(patch: Partial<Brief>) {
    start();
    setIssue("");
    buyer.setDraft({ ...brief, ...patch });
  }

  function goTo(index: number) {
    setIssue("");
    setCopyState("");
    setStep(index);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "start" });
    });
  }

  function next() {
    start();
    if (step === 3) {
      const issue = quantityIssue(brief);
      if (issue) {
        setIssue(issue);
        return;
      }
      const hasDetails =
        modelCount ||
        brief.material ||
        brief.recommendation ||
        brief.logo ||
        brief.artwork ||
        brief.rfid ||
        brief.total ||
        Object.values(brief.fields).some((value) => value.trim());
      if (!hasDetails) {
        setIssue(
          "Choose a model, add a requirement, or ask for manufacturing recommendations before reviewing.",
        );
        return;
      }
      setGenerated(
        new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }).format(
          new Date(),
        ),
      );
      if (!completed.current) {
        completed.current = true;
        track("rfq_builder_completed", { model_count: modelCount });
      }
    }
    goTo(step + 1);
  }

  function field(name: BriefTextField, placeholder?: string) {
    const { label, limit } = briefFields[name];
    const value = brief.fields[name] ?? "";
    const props = {
      id: `brief-${name}`,
      className: fieldStyle,
      value,
      maxLength: limit,
      placeholder,
      onChange: (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
      ) =>
        update({
          fields: {
            ...brief.fields,
            [name]: briefText(name, event.target.value),
          },
        }),
      "aria-describedby": `brief-${name}-hint`,
    };
    return (
      <div key={name}>
        <label
          className="text-sm font-semibold text-eco-green-800"
          htmlFor={props.id}
        >
          {label}
        </label>
        {limit >= 300 ? (
          <textarea {...props} rows={name === "notes" ? 5 : 3} />
        ) : (
          <input {...props} type="text" />
        )}
        <p className="mt-1 text-xs text-gray-700" id={`brief-${name}-hint`}>
          Optional, up to {limit} characters.
        </p>
      </div>
    );
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(text);
      setCopyState("copied");
      track("rfq_brief_exported", { method: "copy" });
    } catch {
      setCopyState("select");
    }
  }

  function requestQuote() {
    buyer.setQuote({
      text,
      destination: brief.fields.destination?.trim() ?? "",
    });
    track("quote_from_rfq", { model_count: modelCount });
    router.push("/contact?from=brief");
  }

  return (
    <section
      aria-label="Manufacturing brief builder"
      className="mx-auto max-w-5xl"
    >
      <div className="print-exclude mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-eco-brown-200 pb-3 sm:hidden">
        <p className="text-sm font-semibold text-eco-green-800">
          Step {step + 1} of {stages.length}
        </p>
        {step > 0 && (
          <details className="text-sm text-eco-green-800">
            <summary className="cursor-pointer font-semibold underline">
              Earlier steps
            </summary>
            <ol className="mt-2 space-y-1">
              {stages.slice(0, step).map(({ title }, index) => (
                <li key={title}>
                  <button
                    type="button"
                    className="min-h-9 underline"
                    onClick={() => goTo(index)}
                  >
                    {index + 1}. {title}
                  </button>
                </li>
              ))}
            </ol>
          </details>
        )}
      </div>
      <nav
        className="print-exclude mb-6 hidden sm:block"
        aria-label="Brief steps"
      >
        <ol className="grid gap-1 border-b border-eco-brown-200 pb-3 text-sm sm:grid-cols-5">
          {stages.map(({ title }, index) => (
            <li
              key={title}
              aria-current={index === step ? "step" : undefined}
              className={
                index === step
                  ? "font-bold text-eco-green-800"
                  : "text-gray-700"
              }
            >
              {index < step ? (
                <button
                  className="min-h-9 text-left underline underline-offset-4"
                  type="button"
                  onClick={() => goTo(index)}
                >
                  {index + 1}. {title}
                </button>
              ) : (
                <span className="inline-block py-1">
                  {index + 1}. {title}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <div
        className={
          step === 4
            ? ""
            : "rounded-lg border border-eco-brown-200 bg-[#fffcf7] p-4 sm:p-6"
        }
      >
        <div className="print-exclude">
          <h2
            tabIndex={-1}
            ref={heading}
            className="scroll-mt-28 font-serif text-3xl text-eco-green-800 md:scroll-mt-32"
          >
            {stages[step].title}
          </h2>
          <p className="mt-2 text-gray-700">{stages[step].introduction}</p>
        </div>
        {step === 0 && (
          <div className="mt-4 space-y-4">
            <fieldset>
              <legend className="text-sm font-semibold text-eco-green-800">
                Which designs are you considering?
              </legend>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                {wallets.map((wallet) => {
                  const checked = brief.modelIds.includes(wallet.id);
                  const image = walletInteriors[wallet.id];
                  return (
                    <div key={wallet.id} className="min-w-0">
                      <label className="relative block h-full cursor-pointer rounded-md border border-eco-brown-200 bg-white p-1.5 has-[:checked]:border-eco-green-700 has-[:checked]:bg-eco-green-50 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-eco-green-700">
                        <input
                          type="checkbox"
                          className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                          checked={checked}
                          aria-label={`${wallet.code} ${wallet.title}`}
                          onChange={() =>
                            update({
                              modelIds: checked
                                ? brief.modelIds.filter(
                                    (id) => id !== wallet.id,
                                  )
                                : [...brief.modelIds, wallet.id],
                            })
                          }
                        />
                        <span className="relative block aspect-[4/3] overflow-hidden rounded bg-[#eee9df]">
                          <Image
                            src={image.src}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 185px, (min-width: 640px) 30vw, 43vw"
                            className="object-cover"
                          />
                        </span>
                        <span className="mt-1 flex items-baseline justify-between gap-1 text-sm font-semibold text-eco-green-900">
                          {wallet.code} {wallet.title}
                          {checked && (
                            <Check
                              size={15}
                              aria-hidden="true"
                              className="shrink-0"
                            />
                          )}
                        </span>
                        <span className="mt-1 block text-xs text-eco-brown-800">
                          {walletDistinctions[wallet.id]}
                        </span>
                      </label>
                    </div>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-eco-brown-800">
                AI-generated design references.{" "}
                <Link
                  className="font-semibold underline"
                  href="/products/compare"
                >
                  Compare the design references
                </Link>
              </p>
            </fieldset>
            <div className="grid items-center gap-3 rounded-md border border-dashed border-eco-brown-400 bg-eco-brown-50 p-3 sm:grid-cols-[145px_1fr]">
              <Plate image={visualGuide.anatomy} sizes="145px" />
              <div>
                <h3 className="font-serif text-xl text-eco-green-900">
                  Bring your own design
                </h3>
                {field(
                  "reference",
                  "Describe the wallet or reference you plan to share separately.",
                )}
              </div>
            </div>
            <DetailDisclosure label="Add dimensions and compartment requirements">
              <div className="grid gap-3 sm:grid-cols-2">
                {field(
                  "dimensions",
                  "Closed width × height × thickness, in mm",
                )}
                {field("cardSlots", "For example, three cards per side")}
                {field("cash", "For example, two sections for US dollar notes")}
                {field("coinId")}
              </div>
              <div className="mt-3">{field("functionality")}</div>
            </DetailDisclosure>
          </div>
        )}
        {step === 1 && (
          <div className="mt-4 space-y-4">
            <VisualOptions
              legend="Leather preference"
              value={brief.material}
              choices={materialOptions}
              onChoose={(value) => {
                const material = readMaterial(value);
                buyer.chooseMaterial(material);
                update({ material });
              }}
            />
            <p className="text-xs text-eco-brown-800">
              Illustrations explain material terms. Confirm choices and
              availability with your supplier.{" "}
              <Link href="/materials" className="font-semibold underline">
                See material differences
              </Link>
            </p>
            <DetailDisclosure label="Add tannage, finish and construction preferences">
              <div className="grid gap-4 sm:grid-cols-[160px_1fr]">
                <Plate image={visualGuide.thickness} sizes="160px" />
                <div className="grid gap-3 sm:grid-cols-2">
                  <OptionField
                    label="Tannage preference"
                    value={brief.fields.tannage ?? ""}
                    choices={[
                      ["Vegetable tannage", "Vegetable tannage"],
                      ["Chrome tannage", "Chrome tannage"],
                    ]}
                    onChange={(value) => setText("tannage", value)}
                  />
                  <OptionField
                    label="Surface finish preference"
                    value={brief.fields.finish ?? ""}
                    choices={[
                      ["Low sheen", "Low sheen"],
                      ["Higher sheen", "Higher sheen"],
                    ]}
                    onChange={(value) => setText("finish", value)}
                  />
                  {(
                    [
                      "colour",
                      "materialDetail",
                      "thickness",
                      "stitching",
                      "edge",
                      "lining",
                    ] as const
                  ).map((key) => field(key))}
                  <OptionField
                    label="RFID layer"
                    value={brief.rfid}
                    choices={[
                      ["requested", "Requested"],
                      ["not-needed", "No requirement"],
                      ["discuss", "Discuss with manufacturer"],
                    ]}
                    onChange={(value) =>
                      update({ rfid: value as Brief["rfid"] })
                    }
                  />
                </div>
              </div>
            </DetailDisclosure>
          </div>
        )}
        {step === 2 && (
          <div className="mt-4 space-y-4">
            <div className="max-w-sm">
              <OptionField
                label="Logo requirement"
                value={brief.logo}
                choices={[
                  ["required", "Brand mark requested"],
                  ["not-needed", "Unbranded"],
                  ["discuss", "Discuss branding options"],
                ]}
                onChange={(value) =>
                  update(withLogoRequirement(brief, value as Brief["logo"]))
                }
              />
            </div>
            <VisualOptions
              legend="Branding method"
              value={brief.fields.logoMethod ?? ""}
              choices={[
                ...brandingMethods.map(({ label, visual }) => ({
                  value: label,
                  label,
                  image: visual,
                })),
                { value: "", label: "Decide later" },
              ]}
              onChoose={(value) => update(withBrandingMethod(brief, value))}
            />
            <p className="text-xs text-eco-brown-800">
              {brief.logo === "not-needed"
                ? "This wallet is unbranded. Choose a method to add a brand mark."
                : "Example marks for discussion. Approve the method on the intended leather."}
            </p>
            {brief.logo !== "not-needed" && (
              <div className="grid items-center gap-3 sm:grid-cols-[1fr_1.2fr]">
                <Plate
                  image={visualGuide.placement}
                  sizes="(min-width: 640px) 350px, 87vw"
                />
                <OptionField
                  label="Example logo placement"
                  value={brief.fields.logoPlacement ?? ""}
                  choices={logoPositions.map((label) => [label, label])}
                  onChange={(value) => setText("logoPlacement", value)}
                />
              </div>
            )}
            <div className="grid items-center gap-3 sm:grid-cols-[1fr_1.2fr]">
              <Plate
                image={visualGuide.packaging}
                sizes="(min-width: 640px) 350px, 87vw"
              />
              <OptionField
                label="Example packaging style"
                value={brief.fields.packaging ?? ""}
                choices={[
                  ["Rigid box", "Rigid box"],
                  ["Paper sleeve", "Paper sleeve"],
                  ["Bulk packing", "Bulk packing"],
                ]}
                onChange={(value) => setText("packaging", value)}
              />
            </div>
            <DetailDisclosure label="Add artwork and packaging details">
              <div className="grid gap-3 sm:grid-cols-2">
                {brief.logo !== "not-needed" && (
                  <>
                    <OptionField
                      label="Artwork availability"
                      value={brief.artwork}
                      choices={[
                        ["ready", "Artwork available"],
                        ["in-progress", "In development"],
                        ["discuss", "Help with artwork specifications"],
                      ]}
                      onChange={(value) =>
                        update({ artwork: value as Brief["artwork"] })
                      }
                    />
                    {field("logoPlacement")}
                    {field("logoMethod")}
                  </>
                )}
                {field(
                  "packaging",
                  "Box, sleeve, SKU labels, inserts or bulk packing",
                )}
              </div>
            </DetailDisclosure>
          </div>
        )}
        {step === 3 && (
          <div className="mt-6 space-y-5">
            {selectedWallets.length > 0 && (
              <p className="text-sm font-semibold text-eco-green-900">
                Order references:{" "}
                {selectedWallets.map(({ code }) => code).join(", ")}
              </p>
            )}
            <p className="text-sm text-gray-700" id="quantity-hint">
              {numberHint}
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold text-eco-green-800">
                Estimated total units (optional)
                <input
                  inputMode="numeric"
                  maxLength={8}
                  aria-describedby="quantity-hint"
                  className={fieldStyle}
                  value={brief.total}
                  onChange={(event) => update({ total: event.target.value })}
                />
              </label>
              {wallets
                .filter((wallet) => brief.modelIds.includes(wallet.id))
                .map((wallet) => (
                  <label
                    key={wallet.id}
                    className="text-sm font-semibold text-eco-green-800"
                  >
                    {wallet.code} estimated units (optional)
                    <input
                      inputMode="numeric"
                      maxLength={8}
                      aria-describedby="quantity-hint"
                      className={fieldStyle}
                      value={brief.quantities[wallet.id] ?? ""}
                      onChange={(event) =>
                        update({
                          quantities: {
                            ...brief.quantities,
                            [wallet.id]: event.target.value,
                          },
                        })
                      }
                    />
                  </label>
                ))}
              {field("distribution")}
              {field("destination")}
              {field("timing")}
            </div>
            {field("notes")}
          </div>
        )}
        {step < 4 && (
          <>
            <label className="mt-6 flex items-center gap-2 text-sm font-semibold text-eco-green-800">
              <input
                type="checkbox"
                className="h-4 w-4 accent-eco-green-700"
                checked={brief.recommendation}
                onChange={(event) =>
                  update({ recommendation: event.target.checked })
                }
              />
              Ask for manufacturing recommendations on open decisions
            </label>
            {issue && (
              <p
                role="alert"
                className="mt-4 text-sm font-semibold text-red-800"
              >
                {issue}
              </p>
            )}
            <div className="mt-6 flex flex-wrap justify-between gap-3">
              {step > 0 ? (
                <button
                  className="btn-secondary"
                  type="button"
                  onClick={() => goTo(step - 1)}
                >
                  Back
                </button>
              ) : (
                <span />
              )}
              <button
                type="button"
                className="btn-primary disabled:opacity-60"
                disabled={!buyer.ready}
                onClick={next}
              >
                {step === 3 ? "Review manufacturing brief" : "Continue"}
              </button>
            </div>
          </>
        )}
        {step === 4 && (
          <>
            <div className="print-exclude mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => goTo(0)}
              >
                Edit requirements
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={copyBrief}
              >
                Copy brief
              </button>
              <PrintAction brief />
              <button
                type="button"
                className="btn-primary"
                onClick={requestQuote}
              >
                Request a manufacturing quote
              </button>
            </div>
            {copyState === "copied" && (
              <p
                role="status"
                className="print-exclude mt-3 text-sm text-eco-green-800"
              >
                Manufacturing brief copied.
              </p>
            )}
            {copyState === "select" && (
              <label className="print-exclude mt-3 block text-sm font-semibold">
                Select and copy your brief
                <textarea
                  autoFocus
                  readOnly
                  rows={8}
                  value={text}
                  className={fieldStyle}
                  onFocus={(event) => event.currentTarget.select()}
                />
              </label>
            )}
            {selectedWallets.length > 0 && (
              <ul
                aria-label="Selected wallet design references"
                className="print-exclude mt-5 grid grid-cols-3 gap-2 sm:grid-cols-5"
              >
                {selectedWallets.map((wallet) => (
                  <li className="min-w-0" key={wallet.id}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-eco-brown-100">
                      <Image
                        src={walletInteriors[wallet.id].src}
                        alt={walletInteriors[wallet.id].alt}
                        fill
                        sizes="190px"
                        className="object-cover"
                      />
                    </div>
                    <p className="mt-1 text-xs font-semibold text-eco-green-800">
                      {wallet.code} {wallet.title}
                    </p>
                  </li>
                ))}
              </ul>
            )}
            <article
              data-print-document
              className="mt-6 rounded-xl border border-eco-green-200 bg-white p-5 sm:p-8"
              aria-label="Completed manufacturing brief"
            >
              <header className="border-b-2 border-eco-green-700 pb-4">
                <p className="text-sm font-bold tracking-wide text-eco-green-700">
                  INDOWOVEN
                </p>
                <h3 className="mt-2 font-serif text-3xl text-eco-green-800">
                  Wallet manufacturing brief
                </h3>
                <p className="mt-2 text-sm text-gray-700">
                  Generated {generated} · Format v{briefVersion}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-gray-700">
                  {briefDisclaimer}
                </p>
              </header>
              {sections.map(({ title, rows }, index) => (
                <section key={title} className="mt-5">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-serif text-xl text-eco-green-800">
                      {title}
                    </h4>
                    <button
                      className="print-exclude min-h-9 text-sm font-semibold text-eco-green-800 underline"
                      aria-label={`Edit ${title.toLowerCase()}`}
                      type="button"
                      onClick={() => goTo(Math.min(3, index))}
                    >
                      Edit
                    </button>
                  </div>
                  <dl className="mt-2 divide-y divide-eco-green-100">
                    {rows.map(({ label, value, status }) => (
                      <div
                        key={label}
                        className="grid gap-1 py-2 sm:grid-cols-[14rem_1fr]"
                      >
                        <dt className="font-semibold text-eco-green-800">
                          {label}
                        </dt>
                        <dd className="whitespace-pre-wrap [overflow-wrap:anywhere] text-sm text-gray-800">
                          <span className="font-semibold text-eco-brown-800">
                            {status}
                          </span>{" "}
                          · {value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ))}
            </article>
          </>
        )}
      </div>
    </section>
  );
}
