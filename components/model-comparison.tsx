"use client";

import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { BriefLink, ModelActions } from "./buyer-actions";
import { useBuyerState } from "./buyer-state";
import { wallets, type Wallet } from "../lib/wallets";
import { walletDistinctions, walletInteriors } from "../lib/wallet-visuals";

const confirm = "Confirm during sampling";
const spec = (wallet: Wallet, ...labels: string[]) =>
  wallet.specs.find(({ label }) => labels.includes(label))?.value;

const rows: [string, (wallet: Wallet) => string | undefined][] = [
  ["Construction", (wallet) => wallet.construction],
  ["Collection role", (wallet) => wallet.positioning],
  ["Closed size (reference)", (wallet) => spec(wallet, "Closed size")],
  ["Open dimensions", (wallet) => wallet.verified?.openSize],
  [
    "Loaded thickness (reference)",
    (wallet) => spec(wallet, "Loaded thickness"),
  ],
  [
    "Card slots (reference)",
    (wallet) => spec(wallet, "Card capacity", "Main card capacity"),
  ],
  [
    "Bill compartment (reference)",
    (wallet) => spec(wallet, "Bill compartment"),
  ],
  ["Bill divider (reference)", (wallet) => spec(wallet, "Center bill divider")],
  ["ID window (reference)", (wallet) => spec(wallet, "ID window")],
  ["Coin pocket", (wallet) => wallet.verified?.coinPocket],
  ["Material reference", (wallet) => spec(wallet, "Reference material")],
  ["Verified material options", (wallet) => wallet.verified?.materialOptions],
  ["Branding positions", (wallet) => wallet.verified?.brandingPositions],
  [
    "Physical sample availability",
    (wallet) => wallet.verified?.sampleAvailability,
  ],
];

export default function ModelComparison() {
  const state = useBuyerState();
  const selected = state.comparison;
  const enough = selected.length >= 2;
  const shown = enough
    ? wallets.filter((wallet) => selected.includes(wallet.id))
    : wallets;
  return (
    <>
      <fieldset className="mt-6">
        <legend className="font-serif text-2xl text-eco-green-900">
          Choose two or three models
        </legend>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 md:gap-3 lg:grid-cols-5">
          {wallets.map((wallet) => {
            const checked = selected.includes(wallet.id);
            const image = walletInteriors[wallet.id];
            return (
              <label
                key={wallet.id}
                className="relative block min-w-0 cursor-pointer rounded-md border border-eco-brown-200 bg-white p-1.5 has-[:checked]:border-eco-green-700 has-[:checked]:bg-eco-green-50 has-[:disabled]:cursor-not-allowed has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-eco-green-700"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  disabled={!checked && selected.length === 3}
                  className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
                  aria-label={`${wallet.code} ${wallet.title}`}
                  onChange={() =>
                    state.updateComparison(
                      checked
                        ? selected.filter((id) => id !== wallet.id)
                        : [...selected, wallet.id],
                    )
                  }
                />
                <span className="relative block aspect-[4/3] overflow-hidden rounded bg-[#eee9df]">
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 225px, (min-width: 640px) 31vw, 47vw"
                    className="object-cover"
                  />
                </span>
                <span className="block px-1 py-2">
                  <span className="flex items-start justify-between gap-1 text-sm font-semibold leading-tight text-eco-green-900">
                    {wallet.code} {wallet.title}{" "}
                    {checked && (
                      <Check
                        size={17}
                        className="shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                  <span className="mt-1 block text-xs text-eco-brown-800">
                    {walletDistinctions[wallet.id]}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-b border-eco-brown-200 pb-4">
        <p role="status" className="text-sm text-eco-brown-800">
          {enough
            ? `Comparing ${selected.length} models`
            : `${selected.length} selected · choose at least two`}
          {selected.length === 3 && ". Clear a selection to choose another."}
        </p>
        <div className="flex flex-wrap gap-x-4 text-sm font-semibold text-eco-green-800">
          {state.shortlist.length >= 2 && (
            <button
              type="button"
              className="min-h-11 underline"
              onClick={() => state.updateComparison(state.shortlist)}
            >
              Compare first {Math.min(3, state.shortlist.length)} shortlisted
              models
            </button>
          )}
          {selected.length ? (
            <button
              type="button"
              className="min-h-11 underline"
              onClick={() => state.updateComparison([])}
            >
              Clear comparison
            </button>
          ) : (
            <button
              type="button"
              className="min-h-11 underline"
              onClick={() => state.updateComparison(["d1", "d3"])}
            >
              Try Slim and Classic
            </button>
          )}
        </div>
      </div>

      {enough && (
        <section className="mt-6" aria-label="Selected model comparison">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-serif text-3xl text-eco-green-900">
              How the interiors differ
            </h2>
            <BriefLink ids={selected} className="btn-primary">
              Add selected models to manufacturing brief
            </BriefLink>
          </div>
          <div
            className={`mt-4 grid grid-cols-2 gap-3 sm:gap-5 ${selected.length === 3 ? "sm:grid-cols-3" : ""}`}
          >
            {shown.map((wallet) => {
              const image = walletInteriors[wallet.id];
              const slots = spec(wallet, "Card capacity", "Main card capacity");
              const count = Number(slots?.match(/^\d+/)?.[0] ?? 0);
              return (
                <article
                  key={wallet.id}
                  className="min-w-0 border-b border-eco-brown-200 pb-4"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-[#eee9df]">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1280px) 576px, (min-width: 640px) 47vw, 45vw"
                      className="object-cover"
                    />
                  </div>
                  <h3 className="mt-2 font-serif text-xl leading-tight text-eco-green-900 sm:text-3xl">
                    <Link
                      href={`/products/${wallet.id}`}
                      className="underline underline-offset-2"
                    >
                      {wallet.code} {wallet.title}
                    </Link>
                  </h3>
                  <dl className="text-sm text-eco-brown-900">
                    <dt className="mt-3 font-semibold">Interior</dt>
                    <dd>{walletDistinctions[wallet.id]}</dd>
                    <dt className="mt-3 font-semibold">Card slots</dt>
                    <dd>
                      {slots ?? confirm}
                      {count > 0 && (
                        <span aria-hidden="true" className="mt-1 flex gap-1">
                          {Array.from({ length: count }, (_, index) => (
                            <span
                              key={index}
                              className="h-2.5 w-3 rounded-sm border border-eco-green-700 bg-eco-green-100 sm:w-5"
                            />
                          ))}
                        </span>
                      )}
                    </dd>
                    <dt className="mt-3 font-semibold">Loaded profile</dt>
                    <dd>{spec(wallet, "Loaded thickness") ?? confirm}</dd>
                    <dt className="mt-3 font-semibold">Bill compartment</dt>
                    <dd>{spec(wallet, "Bill compartment") ?? confirm}</dd>
                    {spec(wallet, "ID window", "Center bill divider") && (
                      <>
                        <dt className="mt-3 font-semibold">
                          Additional layout
                        </dt>
                        <dd>
                          {spec(wallet, "ID window")
                            ? "ID window"
                            : "Centre bill divider"}
                        </dd>
                      </>
                    )}
                    <dt className="mt-3 font-semibold">Collection role</dt>
                    <dd>{wallet.positioning}</dd>
                  </dl>
                  <div className="mt-2">
                    <ModelActions
                      id={wallet.id}
                      code={wallet.code}
                      showCompare={false}
                      compact
                    />
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-3 text-sm text-eco-brown-800">
            Design reference values shown. Confirm the actual materials and
            branding positions during sampling.
          </p>
        </section>
      )}

      <details className="mt-7 border-y border-eco-brown-200">
        <summary className="cursor-pointer py-4 font-semibold text-eco-green-800">
          Detailed comparison specifications
        </summary>
        <div
          tabIndex={0}
          role="region"
          aria-label="Wallet model comparison table"
          className="mb-4 overflow-x-auto rounded-md border border-eco-brown-200"
        >
          <table className="w-full min-w-[37rem] border-collapse bg-white text-left text-sm">
            <caption className="bg-eco-brown-50 p-3 text-left text-eco-brown-800">
              Design reference specifications. Confirm finished dimensions, fit
              and materials on an approved sample.
            </caption>
            <thead className="bg-eco-green-900 text-white">
              <tr>
                <th scope="col" className="p-3">
                  Specification
                </th>
                {shown.map((wallet) => (
                  <th scope="col" className="min-w-32 p-3" key={wallet.id}>
                    <Link className="underline" href={`/products/${wallet.id}`}>
                      {wallet.code} {wallet.title}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, get]) => (
                <tr key={label} className="border-b border-eco-green-100">
                  <th
                    scope="row"
                    className="bg-eco-green-50 p-3 text-eco-green-800"
                  >
                    {label}
                  </th>
                  {shown.map((wallet) => (
                    <td
                      key={wallet.id}
                      className="p-3 align-top text-eco-brown-900"
                    >
                      {get(wallet) ?? confirm}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
      <p className="mt-3 text-xs text-eco-brown-800">
        Wallet images are AI-generated design references.
      </p>
    </>
  );
}
