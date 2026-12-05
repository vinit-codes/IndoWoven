"use client";

import Link from "next/link";
import { useBuyerState } from "./buyer-state";
import { briefPath, emptyBrief, withBrandingMethod } from "../lib/manufacturing-brief";
import type { WalletId } from "../lib/wallets";

export function BriefLink({
  ids,
  children,
  className,
}: {
  ids: WalletId[];
  children: React.ReactNode;
  className?: string;
}) {
  const { addBriefModels } = useBuyerState();
  return (
    <Link
      href={briefPath}
      className={className}
      onNavigate={() => addBriefModels(ids)}
    >
      {children}
    </Link>
  );
}

export function BrandingBriefLink({ method }: { method: string }) {
  const { material, shortlist, setDraft } = useBuyerState();
  return (
    <Link
      href={briefPath}
      onNavigate={() =>
        setDraft((current) =>
          withBrandingMethod(current ?? emptyBrief(shortlist, material), method),
        )
      }
      className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-eco-green-800 underline underline-offset-4"
    >
      Add {method.toLowerCase()} to brief
    </Link>
  );
}

export function ModelActions({
  id,
  code,
  showCompare = true,
  compact = false,
}: {
  id: WalletId;
  code: string;
  showCompare?: boolean;
  compact?: boolean;
}) {
  const state = useBuyerState();
  const saved = state.shortlist.includes(id);
  const selected = state.comparison.includes(id);
  return (
    <div
      className={
        compact
          ? "flex flex-wrap items-center gap-x-2 text-xs font-semibold"
          : "flex flex-wrap items-center gap-3 text-sm font-semibold"
      }
    >
      <button
        type="button"
        aria-label={`Shortlist ${code}`}
        aria-pressed={saved}
        onClick={() => state.toggleShortlist(id)}
        className="min-h-11 rounded-md px-1.5 text-eco-green-800 underline underline-offset-2 aria-pressed:bg-eco-green-100"
      >
        {saved ? "Shortlisted" : "Shortlist"}
      </button>
      {showCompare && (
        <label className="flex min-h-11 items-center gap-1.5 text-eco-green-800 has-[:disabled]:opacity-70">
          <input
            type="checkbox"
            checked={selected}
            disabled={!selected && state.comparison.length >= 3}
            aria-label={`Compare ${code}`}
            onChange={() =>
              state.updateComparison(
                selected
                  ? state.comparison.filter((item) => item !== id)
                  : [...state.comparison, id],
              )
            }
            className="h-4 w-4 accent-eco-green-700"
          />
          Compare
        </label>
      )}
    </div>
  );
}
