"use client";

import Link from "next/link";
import { useBuyerState } from "./buyer-state";
import { BriefLink } from "./buyer-actions";
import { wallets } from "../lib/wallets";

export default function CollectionShortlist() {
  const state = useBuyerState();
  const count = state.shortlist.length;
  return (
    <section
      id="shortlist"
      aria-label="Collection shortlist"
      className="mb-8 scroll-mt-24 border-y border-eco-brown-200 py-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-5">
        <div>
          <h2 className="font-serif text-2xl text-eco-green-800">
            Your collection shortlist
          </h2>
          <p role="status" className="mt-1 text-sm text-gray-700">
            {count
              ? `${count} ${count === 1 ? "model" : "models"} shortlisted.`
              : "Shortlist designs you want to revisit."}{" "}
            {state.comparison.length
              ? `${state.comparison.length} of 3 selected to compare.`
              : "Select up to three to compare."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/products/compare" className="btn-secondary">
            Compare models
          </Link>
          {count > 0 && (
            <BriefLink ids={state.shortlist} className="btn-primary">
              Build brief from shortlist
            </BriefLink>
          )}
        </div>
      </div>
      {count > 0 && (
        <ul className="mt-4 flex flex-wrap items-center gap-3">
          {wallets
            .filter((wallet) => state.shortlist.includes(wallet.id))
            .map((wallet) => (
              <li
                key={wallet.id}
                className="flex items-center gap-2 rounded-md border border-eco-green-200 bg-white p-2 text-sm"
              >
                <Link
                  href={`/products/${wallet.id}`}
                  className="underline text-eco-green-800"
                >
                  {wallet.code} {wallet.title}
                </Link>
                <button
                  type="button"
                  aria-label={`Remove ${wallet.code} from shortlist`}
                  className="px-2 py-1 text-eco-green-800"
                  onClick={() => state.toggleShortlist(wallet.id)}
                >
                  Remove
                </button>
              </li>
            ))}
          <li>
            <button
              type="button"
              className="min-h-11 px-2 text-sm font-semibold text-eco-green-800 underline"
              onClick={state.clearShortlist}
            >
              Clear shortlist
            </button>
          </li>
        </ul>
      )}
    </section>
  );
}
