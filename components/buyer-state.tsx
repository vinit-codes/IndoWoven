"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { track } from "../lib/analytics";
import { readMaterial, type MaterialChoice } from "../lib/material-library";
import { emptyBrief, type Brief } from "../lib/manufacturing-brief";
import { knownWalletIds, type WalletId } from "../lib/wallets";

type QuoteBrief = {
  text: string;
  destination: string;
};

function useBuyerStore() {
  const [shortlist, setShortlist] = useState<WalletId[]>([]);
  const [comparison, setComparison] = useState<WalletId[]>([]);
  const [material, setMaterial] = useState<MaterialChoice | "">("");
  const [draft, setDraft] = useState<Brief | null>(null);
  const [quote, setQuote] = useState<QuoteBrief | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("indowoven-shortlist-v1");
      setShortlist(knownWalletIds(saved ? JSON.parse(saved) : []));
    } catch {
      // The current browser tab can still keep selections in memory.
    }
    try {
      setMaterial(
        readMaterial(sessionStorage.getItem("indowoven-material-v1")),
      );
    } catch {
      // The material preference remains available during this visit.
    }
    setReady(true);
  }, []);

  function updateShortlist(next: WalletId[]) {
    setShortlist(next);
    try {
      localStorage.setItem("indowoven-shortlist-v1", JSON.stringify(next));
    } catch {
      // Persisting selections is optional.
    }
  }

  function toggleShortlist(id: WalletId) {
    const saved = shortlist.includes(id);
    updateShortlist(
      saved ? shortlist.filter((item) => item !== id) : [...shortlist, id],
    );
    track(saved ? "model_removed_from_shortlist" : "model_shortlisted", {
      product_model: id.toUpperCase(),
    });
  }

  function clearShortlist() {
    if (!shortlist.length) return;
    updateShortlist([]);
    track("model_removed_from_shortlist", { model_count: shortlist.length });
  }

  function updateComparison(ids: WalletId[]) {
    const next = knownWalletIds(ids).slice(0, 3);
    if (comparison.length < 2 && next.length >= 2) {
      track("design_compare_started", { model_count: next.length });
    }
    setComparison(next);
  }

  function chooseMaterial(next: MaterialChoice | "") {
    if (material === next && (!draft || draft.material === next)) return;
    setMaterial(next);
    setDraft((current) => (current ? { ...current, material: next } : current));
    try {
      sessionStorage.setItem("indowoven-material-v1", next);
    } catch {
      // The selection still transfers through in-memory state.
    }
    if (next) track("material_selected", { material_choice: next });
  }

  function addBriefModels(ids: WalletId[]) {
    setDraft((current) => ({
      ...(current ?? emptyBrief([], material)),
      modelIds: knownWalletIds([...(current?.modelIds ?? []), ...ids]),
    }));
  }

  return {
    ready,
    shortlist,
    comparison,
    material,
    draft,
    quote,
    toggleShortlist,
    clearShortlist,
    updateComparison,
    chooseMaterial,
    addBriefModels,
    setDraft,
    setQuote,
  };
}

const BuyerState = createContext<ReturnType<typeof useBuyerStore> | null>(null);

export function BuyerStateProvider({ children }: { children: ReactNode }) {
  return (
    <BuyerState.Provider value={useBuyerStore()}>
      {children}
    </BuyerState.Provider>
  );
}

export function useBuyerState() {
  const state = useContext(BuyerState);
  if (!state) throw new Error("Buyer actions require BuyerStateProvider.");
  return state;
}
